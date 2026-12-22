import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { mapDzikirResponse, type Dzikir } from "@/lib/dzikir"
import DoaClient from "./doa-client"

const API_BASE = "https://api.ahmadsanusi.com/v1/doa/kategori"

// API membatasi limit maksimum 100 per halaman
const PAGE_LIMIT = 100

// Env API key dibaca saat runtime, bukan dibekukan saat build
export const dynamic = "force-dynamic"

async function fetchAllDoa(apiKey: string): Promise<Dzikir[]> {
  const items: Dzikir[] = []
  for (let page = 1; page <= 10; page++) {
    const res = await fetch(`${API_BASE}/doa-harian?page=${page}&limit=${PAGE_LIMIT}`, {
      headers: { "X-API-Key": apiKey },
      next: { revalidate: 3600 },
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    // Bentuk respons identik dengan kategori dzikir (data.doa berisi item teks lengkap)
    const pageItems = mapDzikirResponse(await res.json()).items
    items.push(...pageItems)
    if (pageItems.length < PAGE_LIMIT) break
  }
  return items
}

export default async function DoaPage() {
  const apiKey = process.env.AHMADSANUSI_API_KEY

  let items: Dzikir[] | null = null
  let error: string | null = null

  if (!apiKey) {
    error = "API doa belum dikonfigurasi (AHMADSANUSI_API_KEY)."
  } else {
    try {
      items = await fetchAllDoa(apiKey)
    } catch {
      error = "Gagal memuat doa dari server. Coba muat ulang halaman."
    }
  }

  return (
    <main className="min-h-screen bg-[#fcfbf7] text-gray-900 dark:bg-slate-950 dark:text-slate-100">
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center gap-2 mb-6">
          <Link
            href="/"
            className="p-2.5 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
            aria-label="Kembali ke menu utama"
          >
            <ChevronLeft className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold">Doa Harian</h1>
            <p className="text-sm text-gray-600 dark:text-slate-400">
              Kumpulan doa aktivitas sehari-hari lengkap dengan latin dan terjemahan
            </p>
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 text-red-700 dark:text-red-300 text-sm mb-6">
            {error}
          </div>
        )}

        {items && <DoaClient items={items} />}
      </section>
    </main>
  )
}
