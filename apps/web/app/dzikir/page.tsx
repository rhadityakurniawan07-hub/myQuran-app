import Link from "next/link"
import { ChevronLeft, Sunrise, Sunset } from "lucide-react"
import { mapDzikirResponse, type DzikirData } from "@/lib/dzikir"

const API_BASE = "https://api.ahmadsanusi.com/v1/doa/kategori"

const WAKTU = {
  pagi: { slug: "dzikir-pagi", label: "Pagi", Icon: Sunrise },
  petang: { slug: "dzikir-petang", label: "Petang", Icon: Sunset },
} as const

type Waktu = keyof typeof WAKTU

const arabFont = "'Amiri', 'Scheherazade New', serif"

export default async function DzikirPage({ searchParams }: { searchParams: { waktu?: string } }) {
  const waktu: Waktu = searchParams.waktu === "petang" ? "petang" : "pagi"
  const apiKey = process.env.AHMADSANUSI_API_KEY

  let data: DzikirData | null = null
  let error: string | null = null

  if (!apiKey) {
    error = "API dzikir belum dikonfigurasi (AHMADSANUSI_API_KEY)."
  } else {
    try {
      const res = await fetch(`${API_BASE}/${WAKTU[waktu].slug}?page=1&limit=50`, {
        headers: { "X-API-Key": apiKey },
        next: { revalidate: 3600 },
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      data = mapDzikirResponse(await res.json())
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
            aria-label="Kembali ke beranda"
          >
            <ChevronLeft className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold">Dzikir Pagi &amp; Petang</h1>
            <p className="text-sm text-gray-600 dark:text-slate-400">
              Bacaan dzikir harian lengkap dengan latin, terjemahan, dan keutamaan
            </p>
          </div>
        </div>

        <div className="flex gap-2 mb-6 flex-wrap">
          {(Object.keys(WAKTU) as Waktu[]).map((w) => {
            const { Icon } = WAKTU[w]
            const active = waktu === w
            return (
              <Link
                key={w}
                href={`/dzikir?waktu=${w}`}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-medium transition-all active:scale-95 ${
                  active
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "bg-white dark:bg-slate-800 border border-emerald-100 dark:border-emerald-900/20 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
                }`}
              >
                <Icon className="w-4 h-4" />
                Dzikir {WAKTU[w].label}
              </Link>
            )
          })}
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 text-red-700 dark:text-red-300 text-sm mb-6">
            {error}
          </div>
        )}

        {data && data.items.length === 0 && (
          <p className="text-center py-16 text-slate-500 dark:text-slate-400">Belum ada data dzikir.</p>
        )}

        {data && data.items.length > 0 && (
          <div className="grid grid-cols-1 gap-5">
            {data.items.map((d, i) => (
              <article
                key={d.id}
                className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-amber-50 dark:border-amber-900/10 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)]"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 shrink-0 rounded-full border border-amber-300 dark:border-amber-500 flex items-center justify-center text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20">
                      {i + 1}
                    </span>
                    <h2 className="font-bold text-gray-900 dark:text-slate-100">{d.judul}</h2>
                  </div>
                  {d.sumber && (
                    <span className="text-[11px] text-gray-400 dark:text-gray-500 whitespace-nowrap">{d.sumber}</span>
                  )}
                </div>

                <p
                  dir="rtl"
                  className="text-right text-3xl font-medium leading-[2.3] text-gray-900 dark:text-slate-100"
                  style={{ fontFamily: arabFont }}
                >
                  {d.arab}
                </p>

                {d.latin && (
                  <p className="mt-2 italic text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{d.latin}</p>
                )}

                {d.terjemah && (
                  <p className="mt-2 text-base text-gray-800 dark:text-slate-200 leading-relaxed">{d.terjemah}</p>
                )}

                {d.fawaid && (
                  <details className="mt-3">
                    <summary className="cursor-pointer text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      Keutamaan
                    </summary>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{d.fawaid}</p>
                  </details>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
