"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { ping, listPerawi, listHadis, getHadis, type Perawi } from "@/lib/hadithApi"

export default function HadithPage() {
  const [perawi, setPerawi] = useState<Perawi[]>([])
  const [selected, setSelected] = useState<string>("")
  const [items, setItems] = useState<any[]>([])
  const [page, setPage] = useState(1)
  const [detail, setDetail] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    (async () => {
      try {
        await ping()
        const p = await listPerawi()
        setPerawi(p)
        if (p.length) setSelected(p[0]!.slug)
      } catch (e) {
        setError("Gagal memuat perawi.")
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  useEffect(() => {
    if (!selected) return
    setLoading(true)
    setDetail(null)
    listHadis(selected, page, 20)
      .then(r => setItems(r.items))
      .catch(() => setError("Gagal memuat hadis."))
      .finally(() => setLoading(false))
  }, [selected, page])

  return (
    <main className="min-h-screen bg-[#fcfbf7] text-gray-900 dark:bg-slate-950 dark:text-slate-100">
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center gap-2 mb-6">
          <Link href="/" className="p-2.5 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors" aria-label="Kembali">
            <ChevronLeft className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          </Link>
          <h1 className="text-2xl font-bold">Hadis</h1>
        </div>
        {error && <div className="p-4 rounded-xl bg-red-50 text-red-700 text-sm mb-6">{error}</div>}
        <div className="flex flex-wrap gap-2 mb-4">
          {perawi.map(p => (
            <button key={p.slug} onClick={() => { setSelected(p.slug); setPage(1) }}
              className={`px-3 py-1.5 rounded-lg border text-sm ${selected === p.slug ? "bg-emerald-600 text-white" : "bg-white dark:bg-slate-900"}`}>
              {p.name}
            </button>
          ))}
        </div>
        {loading && <p>Memuat...</p>}
        {!loading && items.length === 0 && <p>Tidak ada data.</p>}
        <ul className="space-y-3">
          {items.map((it: any, i: number) => (
            <li key={i} className="p-4 rounded-xl border bg-white dark:bg-slate-900">
              <button onClick={async () => setDetail(await getHadis(selected, it.number ?? it.id))} className="text-emerald-600 font-semibold">
                No. {it.number ?? it.id}
              </button>
              {detail && detail.number === (it.number ?? it.id) && (
                <div className="mt-2">
                  <p className="text-right font-arabic text-xl" dir="rtl">{detail.arab}</p>
                  <p className="mt-2 text-sm">{detail.terjemahan}</p>
                </div>
              )}
            </li>
          ))}
        </ul>
        <div className="flex gap-2 mt-4">
          <button disabled={page <= 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1.5 rounded-lg border disabled:opacity-50">Prev</button>
          <button onClick={() => setPage(p => p + 1)} className="px-3 py-1.5 rounded-lg border">Next</button>
        </div>
      </section>
    </main>
  )
}
