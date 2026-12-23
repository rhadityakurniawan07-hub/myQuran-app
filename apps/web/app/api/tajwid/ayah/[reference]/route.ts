import { NextResponse } from "next/server"

const API_BASE = "https://api.qurani.ai/gw/qh"

export async function GET(_request: Request, { params }: { params: { reference: string } }) {
  if (!/^\d{1,3}:\d{1,3}$/.test(params.reference)) {
    return NextResponse.json({ error: "Format reference harus surah:ayah (contoh 1:1)" }, { status: 400 })
  }
  try {
    const res = await fetch(`${API_BASE}/v1/ayah/${params.reference}/tajweed?tajweedLevel=advanced`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 86400 },
    })
    const data = await res.json()
    return NextResponse.json(data, { status: res.status })
  } catch {
    return NextResponse.json({ error: "Gagal menghubungi API tajwid qurani.ai" }, { status: 502 })
  }
}
