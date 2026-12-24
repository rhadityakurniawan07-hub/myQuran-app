import { NextResponse } from "next/server"
import { extractAsbab, type AsbabItem } from "@/lib/asbab"

const ASBAB_API = "https://api.ahmadsanusi.com/v1/quran"
const QURAN_API = "https://api.quran.com/api/v4"

export const dynamic = "force-dynamic"

export type AyahDetail = {
  surahNumber: number
  ayahNumber: number
  surahName: string
  arabicText: string
  translation: string
  asbab: AsbabItem[]
  source: string
  keyMissing?: boolean
  error?: string
}

function pickName(root: Record<string, unknown> | null, fallback: string) {
  if (!root) return fallback
  for (const k of ["surah_name", "name_id", "name_simple", "nama", "name"]) {
    const v = root[k]
    if (typeof v === "string" && v.trim()) return v.trim()
  }
  return fallback
}

export async function GET(_request: Request, { params }: { params: { reference: string } }) {
  const m = params.reference.match(/^(\d{1,3}):(\d{1,3})$/)
  if (!m) return NextResponse.json({ error: "Format reference harus surah:ayah (contoh 2:255)" }, { status: 400 })
  const surah = Number(m[1])
  const ayah = Number(m[2])
  if (surah < 1 || surah > 114 || ayah < 1) return NextResponse.json({ error: "Nomor surah/ayat tidak valid" }, { status: 400 })

  const key = process.env.AHMADSANUSI_API_KEY?.trim()

  // always fetch verse text from quran.com as reliable base
  const [verseRes, chapterRes] = await Promise.all([
    fetch(`${QURAN_API}/verses/by_key/${surah}:${ayah}?language=id&words=false&fields=text_uthmani,chapter_id,verse_number&translations=33`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 86400 },
    }).catch(() => null),
    fetch(`${QURAN_API}/chapters/${surah}?language=id`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 86400 },
    }).catch(() => null),
  ])

  let arabicText = ""
  let translation = ""
  let surahName = `Surah ${surah}`
  if (verseRes?.ok) {
    const json = await verseRes.json().catch(() => null)
    const v = (json as { verse?: Record<string, unknown> } | null)?.verse
    if (typeof v?.text_uthmani === "string") arabicText = v.text_uthmani
    const trs = v?.translations as Array<{ text?: string }> | undefined
    if (Array.isArray(trs) && typeof trs[0]?.text === "string") {
      translation = trs[0].text.replace(/<[^>]+>/g, "").trim()
    }
  }
  if (chapterRes?.ok) {
    const json = await chapterRes.json().catch(() => null)
    const c = (json as { chapter?: Record<string, unknown> } | null)?.chapter
    const t = c?.translated_name as { name?: string } | undefined
    if (typeof t?.name === "string" && t.name) surahName = t.name
    else if (typeof c?.name_simple === "string") surahName = c.name_simple
  }

  const out: AyahDetail = { surahNumber: surah, ayahNumber: ayah, surahName, arabicText, translation, asbab: [], source: "ahmadsanusi.com" }

  if (!key) {
    out.keyMissing = true
    return NextResponse.json(out)
  }

  try {
    const res = await fetch(`${ASBAB_API}/surah/${surah}/ayat/${ayah}`, {
      headers: { Accept: "application/json", "X-API-Key": key },
      next: { revalidate: 86400 },
    })
    const json = await res.json().catch(() => null)
    if (!res.ok) {
      out.error = `HTTP ${res.status}`
      return NextResponse.json(out)
    }
    const root = ((json as Record<string, unknown> | null)?.data ?? json) as Record<string, unknown> | null
    out.asbab = extractAsbab(root)
    if (!arabicText && typeof root?.arabic === "string") out.arabicText = root.arabic
    if (!translation && typeof root?.translation_id === "string") out.translation = root.translation_id
    const sn = pickName(root, "")
    if (sn && out.surahName === `Surah ${surah}`) out.surahName = sn
    return NextResponse.json(out)
  } catch {
    out.error = "Gagal menghubungi API asbabun nuzul"
    return NextResponse.json(out)
  }
}
