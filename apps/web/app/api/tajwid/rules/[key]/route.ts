import { NextResponse } from "next/server"

const API_BASE = "https://api.qurani.ai/gw/qh"

export async function GET(_request: Request, { params }: { params: { key: string } }) {
  if (!/^[a-z0-9_]+$/i.test(params.key)) {
    return NextResponse.json({ error: "Format rule_key tidak valid (contoh: noon_ghunnah)" }, { status: 400 })
  }
  try {
    const res = await fetch(`${API_BASE}/v1/tajweed/rules/${params.key}?lang=id`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 86400 },
    })
    const data = await res.json()
    return NextResponse.json(data, { status: res.status })
  } catch {
    return NextResponse.json({ error: "Gagal menghubungi API tajwid qurani.ai" }, { status: 502 })
  }
}
