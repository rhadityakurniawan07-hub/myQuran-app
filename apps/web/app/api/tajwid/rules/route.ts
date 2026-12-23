import { NextResponse } from "next/server"

const API_BASE = "https://api.qurani.ai/gw/qh"

// Jangan dibekukan saat build; data di-cache 24 jam lewat fetch di bawah
export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const res = await fetch(`${API_BASE}/v1/tajweed/rules?lang=id`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 86400 },
    })
    const data = await res.json()
    return NextResponse.json(data, { status: res.status })
  } catch {
    return NextResponse.json({ error: "Gagal menghubungi API tajwid qurani.ai" }, { status: 502 })
  }
}
