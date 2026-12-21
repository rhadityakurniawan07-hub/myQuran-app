import { NextResponse } from "next/server"

// Jangan dibekukan saat build; data di-cache 24 jam lewat fetch di bawah
export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const res = await fetch("https://mp3quran.net/api/v3/reciters?language=id", {
      next: { revalidate: 86400 },
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    return NextResponse.json(data)
  } catch {
    return NextResponse.json({ reciters: [] }, { status: 502 })
  }
}
