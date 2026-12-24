import { NextResponse } from "next/server"
import { extractAsbab, type AsbabItem } from "@/lib/asbab"

const ASBAB_API = "https://api.ahmadsanusi.com/v1/quran"
const QURAN_API = "https://api.quran.com/api/v4"

export const dynamic = "force-dynamic"

export type SurahAyahAsbab = {
  ayahNumber: number
  arabicText: string
  translation: string
  asbab: AsbabItem[]
}

type SurahPayload = {
  surahNumber: number
  surahName: string
  totalAyat: number
  ayats: SurahAyahAsbab[]
  source: string
  keyMissing?: boolean
  error?: string
}

function pickName(root: Record<string, unknown> | null, fallback: string) {
  if (!root) return fallback
  for (const k of ["name_id", "name_simple", "nama", "name", "english_name", "surah_name"]) {
    const v = root[k]
    if (typeof v === "string" && v.trim()) return v.trim()
  }
  return fallback
}

async function fetchJson(url: string, headers: Record<string, string>) {
  const res = await fetch(url, { headers, next: { revalidate: 86400 } }).catch(() => null)
  if (!res?.ok) return null
  return res.json().catch(() => null)
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id)
  if (!Number.isInteger(id) || id < 1 || id > 114) {
    return NextResponse.json({ error: "Nomor surah tidak valid" }, { status: 400 })
  }

  const key = process.env.AHMADSANUSI_API_KEY?.trim()
  if (!key) {
    return NextResponse.json({ surahNumber: id, surahName: `Surah ${id}`, totalAyat: 0, ayats: [], source: "ahmadsanusi.com", keyMissing: true } satisfies SurahPayload)
  }

  const headers = { Accept: "application/json", "X-API-Key": key }

  // get surah meta
  let surahName = `Surah ${id}`
  let totalAyat = 0
  const surahJson = await fetchJson(`${ASBAB_API}/surah/${id}`, headers)
  const surahRoot = ((surahJson as Record<string, unknown> | null)?.data ?? surahJson) as Record<string, unknown> | null
  if (surahRoot && !Array.isArray(surahRoot)) {
    surahName = pickName(surahRoot, surahName)
    const ta = surahRoot.total_ayah ?? surahRoot.ayah_count ?? surahRoot.verses_count
    if (typeof ta === "number") totalAyat = ta
  }

  // get ayah list (has_asbabun flag)
  const listJson = await fetchJson(`${ASBAB_API}/surah/${id}/ayat?per_page=300`, headers)
  const listData = ((listJson as Record<string, unknown> | null)?.data ?? []) as unknown
  const list = Array.isArray(listData) ? (listData as Record<string, unknown>[]) : []

  const flagged = list.filter((a) => a.has_asbabun === 1 || a.has_asbabun === true || a.has_asbabun === "1")

  // fetch details for flagged ayats with small concurrency
  const results: SurahAyahAsbab[] = []
  const batchSize = 8
  for (let i = 0; i < flagged.length; i += batchSize) {
    const batch = flagged.slice(i, i + batchSize)
    const details = await Promise.all(batch.map(async (a) => {
      const no = typeof a.ayah_number === "number" ? a.ayah_number : typeof a.number === "number" ? a.number : 0
      if (!no) return null
      const detail = await fetchJson(`${ASBAB_API}/surah/${id}/ayat/${no}`, headers)
      const root = ((detail as Record<string, unknown> | null)?.data ?? detail) as Record<string, unknown> | null
      if (!root) return null
      const asbab = extractAsbab(root)
      if (!asbab.length) return null
      const arabicText = typeof root.arabic === "string" ? root.arabic : typeof root.text_arab === "string" ? root.text_arab : ""
      const translation = typeof root.translation_id === "string" ? root.translation_id : typeof root.translation === "string" ? root.translation : ""
      return { ayahNumber: no, arabicText, translation, asbab } satisfies SurahAyahAsbab
    }))
    for (const d of details) if (d) results.push(d)
  }

  results.sort((a, b) => a.ayahNumber - b.ayahNumber)

  // fill name from quran.com if still default
  if (surahName === `Surah ${id}`) {
    const q = await fetchJson(`${QURAN_API}/chapters/${id}?language=id`, { Accept: "application/json" })
    const c = ((q as Record<string, unknown> | null)?.chapter ?? null) as Record<string, unknown> | null
    const t = c?.translated_name as { name?: string } | undefined
    if (typeof t?.name === "string" && t.name) surahName = t.name
    else if (typeof c?.name_simple === "string") surahName = c.name_simple
  }

  return NextResponse.json({ surahNumber: id, surahName, totalAyat: totalAyat || list.length, ayats: results, source: "ahmadsanusi.com" } satisfies SurahPayload)
}
