"use client"

import { useMemo, useState } from "react"
import { ChevronDown, Search } from "lucide-react"
import type { Dzikir } from "@/lib/dzikir"

const arabFont = "'Amiri', 'Scheherazade New', serif"

export default function DoaClient({ items }: { items: Dzikir[] }) {
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    if (!q) return items
    return items.filter(
      (d) =>
        d.judul.toLowerCase().includes(q) ||
        d.terjemah.toLowerCase().includes(q) ||
        d.latin.toLowerCase().includes(q),
    )
  }, [items, query])

  return (
    <>
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari doa (judul, latin, atau arti)..."
          className="w-full pl-9 pr-4 py-3 rounded-2xl bg-white dark:bg-slate-800 border border-emerald-100 dark:border-emerald-900/20 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all"
        />
      </div>

      <p className="text-xs text-gray-500 dark:text-slate-400 mb-4">Menampilkan {filtered.length} doa</p>

      {filtered.length === 0 ? (
        <p className="text-center py-16 text-slate-500 dark:text-slate-400">Doa tidak ditemukan.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((d) => (
            <details
              key={d.id}
              className="group bg-white dark:bg-slate-800 rounded-2xl border border-amber-50 dark:border-amber-900/10 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)]"
            >
              <summary className="cursor-pointer list-none flex items-center justify-between gap-3 p-5">
                <span className="min-w-0">
                  <span className="block font-bold text-gray-900 dark:text-slate-100">{d.judul}</span>
                  {d.sumber && <span className="block text-[11px] text-gray-400 dark:text-gray-500 mt-0.5">{d.sumber}</span>}
                </span>
                <ChevronDown className="w-4 h-4 shrink-0 text-gray-400 transition-transform group-open:rotate-180" />
              </summary>

              <div className="px-5 pb-5">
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
                  <p className="mt-3 text-sm text-emerald-700 dark:text-emerald-400 leading-relaxed">{d.fawaid}</p>
                )}
              </div>
            </details>
          ))}
        </div>
      )}
    </>
  )
}
