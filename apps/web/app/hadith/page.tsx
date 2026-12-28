"use client"
import { useEffect, useState, useRef } from "react"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { ping, listPerawi, listHadis, type Perawi } from "@/lib/hadithApi"

export default function HadithPage() {
  const [perawi, setPerawi] = useState<Perawi[]>([])
  const [kitab, setKitab] = useState<string>("")
  const [page, setPage] = useState(1)
  const [limit] = useState(20)
  const [totalAvailable, setTotalAvailable] = useState(0)
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const topRef = useRef<HTMLDivElement>(null)

  const totalPages = Math.max(1, Math.ceil(totalAvailable / limit))

  async function loadPerawi() {
    setLoading(true)
    setError(null)
    try {
      await ping()
      const p = await listPerawi()
      setPerawi(p)
      if (p.length && !kitab) {
        setKitab(p[0]!.slug)
        setTotalAvailable(p[0]!.total)
      }
    } catch {
      setError("Gagal memuat perawi. Coba lagi.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadPerawi() }, [])

  useEffect(() => {
    if (!kitab) return
    const found = perawi.find(x => x.slug === kitab)
    if (found) setTotalAvailable(found.total)
    setPage(1)
  }, [kitab])

  useEffect(() => {
    if (!kitab) return
    const ctrl = new AbortController()
    let cancelled = false
    setLoading(true)
    setError(null)
    const start = (page - 1) * limit + 1
    const end = Math.min(page * limit, totalAvailable || page * limit)
    listHadis(kitab, start, limit)
      .then(r => {
        if (cancelled) return
        setItems(r.items)
      })
      .catch(() => {
        if (cancelled) return
        setError("Gagal memuat hadis. Coba lagi.")
      })
      .finally(() => {
        if (cancelled) return
        setLoading(false)
        topRef.current?.scrollIntoView({ behavior: "smooth" })
      })
    return () => { cancelled = true; ctrl.abort() }
  }, [kitab, page])

  return (
    <main className="min-h-screen bg-[#fcfbf7] text-gray-900 dark:bg-slate-950 dark:text-slate-100">
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center gap-2 mb-6">
          <Link href="/" className="p-2.5 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors" aria-label="Kembali">
            <ChevronLeft className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          </Link>
          <h1 className="text-2xl font-bold">Hadis</h1>
        </div>
        <div ref={topRef} />
        {error && (
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 text-red-700 dark:text-red-300 text-sm mb-6 flex items-center gap-3">
            {error}
            <button onClick={() => { loadPerawi() }} className="px-3 py-1 rounded-lg border text-sm">Coba lagi</button>
          </div>
        )}
        <div className="flex flex-wrap gap-2 mb-4">
          {perawi.map(p => (
            <button key={p.slug} onClick={() => setKitab(p.slug)}
              className={`px-3 py-1.5 rounded-lg border text-sm ${kitab === p.slug ? "bg-emerald-600 text-white" : "bg-white dark:bg-slate-900"}`}>
              {p.name}
            </button>
          ))}
        </div>
        {!loading && items.length > 0 && (
          <p className="text-sm text-gray-600 dark:text-slate-400 mb-3">
            Menampilkan {(page - 1) * limit + 1}–{Math.min(page * limit, totalAvailable)} dari {totalAvailable} hadis • Halaman {page} / {totalPages}
          </p>
        )}
        {loading && <p>Memuat...</p>}
        {!loading && items.length === 0 && !error && <p>Tidak ada data.</p>}
        <ul className="space-y-3">
          {items.map((it: any, i: number) => (
            <li key={i} className="p-4 rounded-xl border bg-white dark:bg-slate-900">
              <p className="text-emerald-600 font-semibold mb-2">No. {it.number}</p>
              <p className="text-right font-arabic text-xl" dir="rtl">{it.arab}</p>
              <p className="mt-2 text-sm">{it.id}</p>
            </li>
          ))}
        </ul>
        <div className="flex gap-2 mt-4">
          <button disabled={page <= 1 || loading} onClick={() => setPage(p => Math.max(1, p - 1))} className="px-3 py-1.5 rounded-lg border disabled:opacity-50">Prev</button>
          <button disabled={page >= totalPages || loading || items.length === 0} onClick={() => setPage(p => p + 1)} className="px-3 py-1.5 rounded-lg border disabled:opacity-50">Next</button>
        </div>
      </section>
    </main>
  )
}
