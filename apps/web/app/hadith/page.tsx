"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { ping, listPerawi, listHadis, getHadis, type Perawi } from "@/lib/hadithApi"

export default function HadithPage() {
  const [perawi, setPerawi] = useState<Perawi[]>([])
  const [selected, setSelected] = useState<string>("")
  const [items, setItems] = useState<any[]>([])
  const [start, setStart] = useState(1)
  const [total, setTotal] = useState(0)
  const [detail, setDetail] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const LIMIT = 20

  async function loadPerawi() {
    setLoading(true)
    setError(null)
    try {
      await ping()
      const p = await listPerawi()
      setPerawi(p)
      if (p.length) setSelected(p[0]!.slug)
    const found = p.find(x => x.slug === (p[0]!.slug))
    if (found) setTotal(found.total)
    } catch {
      setError("Gagal memuat perawi. Coba lagi.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadPerawi() }, [])

  useEffect(() => {
    if (!selected) return
    const found = perawi.find(x => x.slug === selected)
    if (found) setTotal(found.total)
    setLoading(true)
    setDetail(null)
    setError(null)
    listHadis(selected, start, LIMIT)
      .then(r => { setItems(r.items); setTotal(r.total) })
      .catch(() => setError("Gagal memuat hadis. Coba lagi."))
      .finally(() => setLoading(false))
  }, [selected, start])

  return (
    <main className="min-h-screen bg-[#fcfbf7] text-gray-900 dark:bg-slate-950 dark:text-slate-100">
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center gap-2 mb-6">
          <Link href="/" className="p-2.5 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors" aria-label="Kembali">
            <ChevronLeft className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          </Link>
          <h1 className="text-2xl font-bold">Hadis</h1>
        </div>
        {error && (
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 text-red-700 dark:text-red-300 text-sm mb-6 flex items-center gap-3">
            {error}
            <button onClick={loadPerawi} className="px-3 py-1 rounded-lg border text-sm">Coba lagi</button>
          </div>
        )}
        <div className="flex flex-wrap gap-2 mb-4">
          {perawi.map(p => (
            <button key={p.slug} onClick={() => { setSelected(p.slug); setStart(1) }}
              className={`px-3 py-1.5 rounded-lg border text-sm ${selected === p.slug ? "bg-emerald-600 text-white" : "bg-white dark:bg-slate-900"}`}>
              {p.name}
            </button>
          ))}
        </div>
        {loading && <p>Memuat...</p>}
        {!loading && items.length === 0 && !error && <p>Tidak ada data.</p>}
        <ul className="space-y-3">
          {items.map((it: any, i: number) => (
            <li key={i} className="p-4 rounded-xl border bg-white dark:bg-slate-900">
              <button onClick={async () => setDetail(await getHadis(selected, it.number))} className="text-emerald-600 font-semibold">
                No. {it.number}
              </button>
              {detail && detail.number === it.number && (
                <div className="mt-2">
                  <p className="text-right font-arabic text-xl" dir="rtl">{detail.arab}</p>
                  <p className="mt-2 text-sm">{detail.terjemahan}</p>
                </div>
              )}
            </li>
          ))}
        </ul>
        <div className="flex gap-2 mt-4">
          <button disabled={start <= 1} onClick={() => setStart(s => Math.max(1, s - LIMIT))} className="px-3 py-1.5 rounded-lg border disabled:opacity-50">Prev</button>
          <button disabled={start + LIMIT > total && total > 0} onClick={() => setStart(s => s + LIMIT)} className="px-3 py-1.5 rounded-lg border disabled:opacity-50">Next</button>
        </div>
      </section>
    </main>
  )
}
