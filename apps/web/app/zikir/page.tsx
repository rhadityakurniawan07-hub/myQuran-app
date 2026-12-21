import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { mapDzikirResponse, type DzikirData } from "@/lib/dzikir"
import ZikirClient from "./zikir-client"

const API_BASE = "https://api.ahmadsanusi.com/v1/doa/kategori"

// Env API key dibaca saat runtime, bukan dibekukan saat build
export const dynamic = "force-dynamic"

async function fetchDzikir(apiKey: string, slug: string): Promise<DzikirData> {
  const res = await fetch(`${API_BASE}/${slug}?page=1&limit=50`, {
    headers: { "X-API-Key": apiKey },
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return mapDzikirResponse(await res.json())
}

export default async function ZikirPage() {
  const apiKey = process.env.AHMADSANUSI_API_KEY

  let pagi: DzikirData | null = null
  let petang: DzikirData | null = null
  let error: string | null = null

  if (!apiKey) {
    error = "API dzikir belum dikonfigurasi (AHMADSANUSI_API_KEY)."
  } else {
    try {
      ;[pagi, petang] = await Promise.all([fetchDzikir(apiKey, "dzikir-pagi"), fetchDzikir(apiKey, "dzikir-petang")])
    } catch {
      error = "Gagal memuat dzikir dari server. Coba muat ulang halaman."
    }
  }

  return (
    <main className="min-h-screen bg-[#fcfbf7] text-gray-900 dark:bg-slate-950 dark:text-slate-100">
      <section className="max-w-5xl mx-auto px-6 py-6">
        <div className="flex items-center gap-2 mb-6">
          <Link
            href="/"
            className="p-2.5 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
            aria-label="Kembali ke menu utama"
          >
            <ChevronLeft className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          </Link>
          <h1 className="text-2xl font-bold">Zikir</h1>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 text-red-700 dark:text-red-300 text-sm mb-6">
            {error}
          </div>
        )}

        {pagi && petang && <ZikirClient pagi={pagi} petang={petang} />}
      </section>
    </main>
  )
}
