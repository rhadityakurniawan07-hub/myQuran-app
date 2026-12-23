import { NextResponse } from "next/server"

// Endpoint publik; bisa diarahkan ke gateway resmi lewat env (tanpa hardcode kredensial)
const API_BASE = process.env.QURAN_API_BASE_URL ?? "https://api.quran.com/api/v4"

export async function GET(_request: Request, { params }: { params: { reference: string } }) {
  const ref = params.reference
  const match = ref.match(/^(\d{1,3}):(\d{1,3})$/)
  if (!match) {
    return NextResponse.json({ error: "Format reference harus surah:ayah (contoh 1:1)" }, { status: 400 })
  }
  const surahNumber = match[1]

  const headers: Record<string, string> = { Accept: "application/json" }
  if (process.env.QURAN_API_TOKEN) headers.Authorization = `Bearer ${process.env.QURAN_API_TOKEN}`

  try {
    const res = await fetch(`${API_BASE}/verses/by_key/${ref}?fields=text_uthmani_tajweed`, {
      headers,
      next: { revalidate: 86400 },
    })
    const json = await res.json().catch(() => null)
    let text: string | undefined = json?.verse?.text_uthmani_tajweed
    let source = "by_key"

    // Fallback: field tidak tersedia pada by_key → ambil per chapter lalu filter ayat
    if (res.ok && !text) {
      const fallback = await fetch(`${API_BASE}/quran/verses/uthmani_tajweed?chapter_number=${surahNumber}`, {
        headers,
        next: { revalidate: 86400 },
      })
      const fallbackJson = await fallback.json().catch(() => null)
      const verses: { verse_key?: string; text_uthmani_tajweed?: string }[] = fallbackJson?.verses ?? []
      text = verses.find((v) => v.verse_key === ref)?.text_uthmani_tajweed
      source = "chapter_fallback"
    }

    if (!text) {
      return NextResponse.json(
        { error: `Tajwid tidak tersedia untuk ayat ${ref}` },
        { status: res.ok ? 404 : res.status },
      )
    }
    return NextResponse.json({ verseKey: ref, text, source })
  } catch {
    return NextResponse.json({ error: "Gagal menghubungi Quran.com API" }, { status: 502 })
  }
}
