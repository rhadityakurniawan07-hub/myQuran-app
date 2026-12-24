import { NextResponse } from "next/server"

const ASBAB_API = "https://api.ahmadsanusi.com/v1/quran"
const QURAN_API = "https://api.quran.com/api/v4"

export const dynamic = "force-dynamic"

export type SurahInfo = { nomor: number; nama: string; namaArab: string; jumlahAyat: number }

function mapAhmad(list: unknown): SurahInfo[] {
  const arr = Array.isArray(list) ? list : []
  return arr.flatMap((s) => {
    const r = s as Record<string, unknown>
    const nomor = typeof r.id === "number" ? r.id : typeof r.number === "number" ? r.number : 0
    if (!nomor) return []
    const nama = (typeof r.name_id === "string" && r.name_id) || (typeof r.name_simple === "string" && r.name_simple) || (typeof r.name === "string" && r.name) || (typeof r.english_name === "string" && r.english_name) || `Surah ${nomor}`
    const namaArab = (typeof r.name_arabic === "string" && r.name_arabic) || (typeof r.arabic === "string" && r.arabic) || ""
    const jumlahAyat = typeof r.total_ayah === "number" ? r.total_ayah : typeof r.ayah_count === "number" ? r.ayah_count : typeof r.verses_count === "number" ? r.verses_count : 0
    return [{ nomor, nama, namaArab, jumlahAyat }]
  })
}

export async function GET() {
  const key = process.env.AHMADSANUSI_API_KEY?.trim()
  if (key) {
    try {
      const res = await fetch(`${ASBAB_API}/surah`, {
        headers: { Accept: "application/json", "X-API-Key": key },
        next: { revalidate: 86400 },
      })
      const json = await res.json().catch(() => null)
      if (res.ok) {
        const data = (json as { data?: unknown } | null)?.data ?? json
        const surahs = mapAhmad(data)
        if (surahs.length) return NextResponse.json({ surahs, source: "ahmadsanusi.com" })
      }
    } catch {}
  }

  try {
    const res = await fetch(`${QURAN_API}/chapters?language=id`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 86400 },
    })
    const json = await res.json().catch(() => null)
    if (!res.ok) return NextResponse.json({ error: "Gagal memuat daftar surah" }, { status: 502 })
    const chapters = ((json as { chapters?: unknown[] } | null)?.chapters ?? []) as Record<string, unknown>[]
    const surahs: SurahInfo[] = chapters.map((c) => {
      const t = c.translated_name as { name?: string } | undefined
      return {
        nomor: typeof c.id === "number" ? c.id : 0,
        nama: (typeof t?.name === "string" && t.name) || (typeof c.name_simple === "string" && c.name_simple) || `Surah ${c.id}`,
        namaArab: typeof c.name_arabic === "string" ? c.name_arabic : "",
        jumlahAyat: typeof c.verses_count === "number" ? c.verses_count : 0,
      }
    }).filter((s) => s.nomor > 0)
    return NextResponse.json({ surahs, source: "quran.com", keyMissing: !key })
  } catch {
    return NextResponse.json({ error: "Gagal memuat daftar surah" }, { status: 502 })
  }
}
