"use client"

import { useEffect, useMemo, useState } from "react"
import { useStore } from "@/store/use-audio-store"
import { findDefaultQari, toQariOptions, type QariOption } from "@/lib/mp3quran"
import { ChevronDown, Search, X } from "lucide-react"

export default function QariPicker() {
  const { selectedQari, setSelectedQari } = useStore()
  const [open, setOpen] = useState(false)
  const [qaris, setQaris] = useState<QariOption[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState("")

  useEffect(() => {
    let cancelled = false
    fetch("/api/mp3quran/reciters")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((json) => {
        if (cancelled) return
        const options = toQariOptions(json)
        setQaris(options)
        if (!useStore.getState().selectedQari) {
          const def = findDefaultQari(options)
          if (def) useStore.getState().setSelectedQari(def)
        }
      })
      .catch(() => {
        if (!cancelled) setError("Gagal memuat daftar qari.")
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    if (!q) return qaris
    return qaris.filter((x) => `${x.name} ${x.moshafName}`.toLowerCase().includes(q))
  }, [qaris, search])

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-emerald-100 dark:border-emerald-900/20 text-emerald-700 dark:text-emerald-300 text-sm font-medium hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-all active:scale-95 max-w-[220px]"
        aria-label="Pilih qari murottal"
      >
        <span className="truncate">{selectedQari ? selectedQari.name : loading ? "Memuat qari..." : "Pilih Qari"}</span>
        <ChevronDown className="w-3.5 h-3.5 shrink-0" />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Daftar qari"
        >
          <div
            className="w-full max-w-lg max-h-[80vh] flex flex-col bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-slate-800">
              <h2 className="font-bold text-gray-900 dark:text-slate-100">Pilih Qari</h2>
              <button onClick={() => setOpen(false)} aria-label="Tutup" className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800">
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            <div className="p-4 pb-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari nama qari..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all"
                  autoFocus
                />
              </div>
            </div>

            <div className="overflow-y-auto p-2">
              {loading && <p className="text-center text-sm text-gray-500 py-8">Memuat daftar qari...</p>}
              {error && <p className="text-center text-sm text-red-500 py-8">{error}</p>}
              {!loading &&
                !error &&
                filtered.map((q) => {
                  const active = selectedQari?.id === q.id && selectedQari?.moshafName === q.moshafName
                  return (
                    <button
                      key={`${q.id}-${q.moshafName}`}
                      onClick={() => {
                        setSelectedQari(q)
                        setOpen(false)
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-xl transition-colors ${
                        active
                          ? "bg-emerald-50 dark:bg-emerald-900/20"
                          : "hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
                      }`}
                    >
                      <span className="block text-sm font-medium text-gray-900 dark:text-slate-100">{q.name}</span>
                      <span className="block text-xs text-gray-500 dark:text-gray-400">{q.moshafName}</span>
                    </button>
                  )
                })}
              {!loading && !error && filtered.length === 0 && (
                <p className="text-center text-sm text-gray-500 py-8">Qari tidak ditemukan.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
