"use client"

import { useState } from "react"
import { Sun, Moon } from "lucide-react"
import type { DzikirData } from "@/lib/dzikir"

const arabFont = "'Amiri', 'Scheherazade New', serif"

const WAKTU_INFO = {
  pagi: {
    label: "Pagi",
    title: "Dzikir Pagi",
    desc: "Dibaca setelah Subuh hingga terbit matahari",
    arabic: "أذكار الصباح",
  },
  petang: {
    label: "Petang",
    title: "Dzikir Petang",
    desc: "Dibaca setelah Ashar hingga terbenam matahari",
    arabic: "أذكار المساء",
  },
} as const

type Waktu = keyof typeof WAKTU_INFO

export default function ZikirClient({ pagi, petang }: { pagi: DzikirData; petang: DzikirData }) {
  const [waktu, setWaktu] = useState<Waktu>("pagi")

  const data = waktu === "pagi" ? pagi : petang
  const info = WAKTU_INFO[waktu]

  return (
    <>
      {/* Switcher Pagi / Petang */}
      <div className="flex w-fit items-center rounded-full bg-[#e9ebe6] p-1.5 mb-6">
        <div className="flex items-center gap-1">
          {(["pagi", "petang"] as Waktu[]).map((w) => {
            const active = waktu === w
            const Icon = w === "pagi" ? Sun : Moon
            return (
              <button
                key={w}
                onClick={() => setWaktu(w)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all active:scale-95 ${
                  active
                    ? "bg-[#163b27] text-white shadow-sm"
                    : "text-[#2f3e35] hover:bg-white/50"
                }`}
              >
                <Icon className="w-4 h-4" />
                {WAKTU_INFO[w].label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Card utama dzikir */}
      <div className="relative overflow-hidden rounded-[28px] bg-[#1b3d28] text-white p-6 sm:p-8 mb-8">
        <svg
          className="absolute -top-8 -right-8 w-52 h-52 text-white/10 pointer-events-none"
          viewBox="0 0 200 200"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          aria-hidden="true"
        >
          <rect x="40" y="40" width="120" height="120" transform="rotate(45 100 100)" />
          <rect x="62" y="62" width="76" height="76" transform="rotate(45 100 100)" />
          <circle cx="100" cy="100" r="72" />
          <circle cx="100" cy="100" r="52" />
        </svg>

        <div className="relative flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#a8bfa8]">Amalan Harian</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-1.5 text-white">{info.title}</h2>
            <p className="text-sm text-[#d2dfd3] mt-2 max-w-sm leading-relaxed">{info.desc}</p>
          </div>
          <p dir="rtl" className="shrink-0 text-3xl sm:text-4xl leading-tight text-white" style={{ fontFamily: arabFont }}>
            {info.arabic}
          </p>
        </div>
      </div>

      {/* Daftar amalan */}
      <div className="grid grid-cols-1 gap-5">
        {data.items.map((d, i) => (
            <article
              key={d.id}
              className="p-5 rounded-2xl border bg-white dark:bg-slate-800 border-amber-50 dark:border-amber-900/10 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] transition-all"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="w-6 h-6 shrink-0 rounded-full border border-amber-300 dark:border-amber-500 flex items-center justify-center text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-slate-100">{d.judul}</h3>
                  {d.sumber && <p className="text-[11px] text-gray-400 dark:text-gray-500">{d.sumber}</p>}
                </div>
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
    </>
  )
}
