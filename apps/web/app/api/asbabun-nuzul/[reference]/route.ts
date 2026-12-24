import { NextResponse } from "next/server"

const ASBAB_API = "https://api.ahmadsanusi.com/v1/quran/surah"
const QURAN_API = "https://api.quran.com/api/v4"

export const dynamic = "force-dynamic"

type Out = {
  surahNumber: number
  ayahNumber: number
  surahName: string
  arabicText: string
  asbabunNuzul: string | null
  source: string
  keyMissing?: boolean
  asbabunError?: string
}

function pickAsbab(data: unknown): string | null {
  const d = data as Record<string, unknown> | null
  const root = (d?.data ?? d) as Record<string, unknown> | null
  const nested = root?.asbabun_nuzul as Record<string, unknown> | string | undefined
  const candidates = [
    root?.asbabun_nuzul,
    root?.asbabunNuzul,
    root?.asbab_nuzul,
    typeof nested === "object" && nested ? nested.text : undefined,
    typeof nested === "object" && nested ? nested.deskripsi : undefined,
  ]
  for (const c of candidates) {
    if (typeof c === "string" && c.trim()) return c.trim()
    if (Array.isArray(c)) {
      const joined = c.filter((x): x is string => typeof x === "string" && Boolean(x.trim())).join("\n\n").trim()
      if (joined) return joined
    }
  }
  return null
}

export async function GET(_request: Request, { params }: { params: { reference: string } }) {
  const m = params.reference.match(/^(\d{1,3}):(\d{1,3})$/)
  if (!m) return NextResponse.json({ error: "Format reference harus surah:ayah (contoh 2:255)" }, { status: 400 })
  const surah = Number(m[1])
  const ayah = Number(m[2])
  if (surah < 1 || surah > 114 || ayah < 1) {
    return NextResponse.json({ error: "Nomor surah/ayat tidak valid" }, { status: 400 })
  }

  const key = process.env.AHMADSANUSI_API_KEY?.trim()

  const [verseRes, chapterRes] = await Promise.all([
    fetch(`${QURAN_API}/verses/by_key/${surah}:${ayah}?language=id&words=false&fields=text_uthmani,chapter_id,verse_number`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 86400 },
    }).catch(() => null),
    fetch(`${QURAN_API}/chapters/${surah}?language=id`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 86400 },
    }).catch(() => null),
  ])

  let arabicText = ""
  let surahName = `Surah ${surah}`
  let verseFound = false

  if (verseRes?.ok) {
    const json = await verseRes.json().catch(() => null)
    const v = (json as { verse?: Record<string, unknown> } | null)?.verse
    if (typeof v?.text_uthmani === "string") {
      arabicText = v.text_uthmani
      verseFound = true
    }
  }
  if (chapterRes?.ok) {
    const json = await chapterRes.json().catch(() => null)
    const c = (json as { chapter?: Record<string, unknown> } | null)?.chapter
    const name = c?.name_simple ?? c?.translated_name
    if (typeof name === "string" && name.trim()) surahName = name
    else if (name && typeof name === "object" && typeof (name as { name?: unknown }).name === "string") {
      surahName = (name as { name: string }).name
    }
  }

  const out: Out = {
    surahNumber: surah,
    ayahNumber: ayah,
    surahName,
    arabicText,
    asbabunNuzul: null,
    source: "ahmadsanusi.com",
  }

  if (!key) {
    out.keyMissing = true
  } else {
    try {
      const res = await fetch(`${ASBAB_API}/${surah}/ayat/${ayah}`, {
        headers: { Accept: "application/json", "X-API-Key": key },
        next: { revalidate: 86400 },
      })
      const json = await res.json().catch(() => null)
      if (!res.ok) {
        out.asbabunError = `HTTP ${res.status}`
      } else {
        out.asbabunNuzul = pickAsbab(json)
        if (!verseFound) {
          const root = ((json as Record<string, unknown> | null)?.data ?? json) as Record<string, unknown> | null
          const t = root?.text_arab ?? root?.arab ?? root?.text
          if (typeof t === "string" && t.trim()) out.arabicText = t.trim()
        }
        const root = ((json as Record<string, unknown> | null)?.data ?? json) as Record<string, unknown> | null
        const sn = root?.surah_name ?? root?.nama_surat ?? root?.surah
        if (typeof sn === "string" && sn.trim() && surahName === `Surah ${surah}`) out.surahName = sn.trim()
      }
    } catch {
      out.asbabunError = "Gagal menghubungi API asbabun nuzul"
    }
  }

  if (!verseFound && !out.arabicText && out.asbabunNuzul === null && out.asbabunError) {
    return NextResponse.json({ error: out.asbabunError }, { status: 502 })
  }

  return NextResponse.json(out)
}
