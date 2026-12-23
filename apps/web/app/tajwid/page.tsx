"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import AnalisisTajwid from "./analisis"

export default function TajwidPage() {
  const [tab, setTab] = useState<"panduan" | "analisis">("panduan")

  return (
    <main className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="flex items-center gap-1 mb-4">
          <Link
            href="/"
            className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Kembali ke menu utama"
          >
            <ChevronLeft className="w-5 h-5 text-slate-600 dark:text-slate-300" />
          </Link>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
          Panduan Tajwid
        </h1>

        <div className="flex gap-2 mb-8">
          {(
            [
              { key: "panduan", label: "Panduan Tajwid" },
              { key: "analisis", label: "Analisis Per Ayat" },
            ] as const
          ).map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                tab === t.key
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "panduan" ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">Panduan tajwid sedang tidak ditampilkan.</p>
        ) : (
          <AnalisisTajwid />
        )}
      </section>
    </main>
  )
}
