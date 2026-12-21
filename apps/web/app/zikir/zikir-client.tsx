"use client"

import { useState } from "react"
import { Sun, Moon, Circle, CircleCheck } from "lucide-react"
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
  const [checked, setChecked] = useState<Record<Waktu, number[]>>({ pagi: [], petang: [] })

  const data = waktu === "pagi" ? pagi : petang
  const info = WAKTU_INFO[waktu]

  const toggleChecked = (id: number) =>
    setChecked((prev) => ({
      ...prev,
      [waktu]: prev[waktu].includes(id) ? prev[waktu].filter((x) => x !== id) : [...prev[waktu], id],
    }))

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
        {data.items.map((d, i) => {
          const isDone = checked[waktu].includes(d.id)
          return (
            <article
              key={d.id}
              className={`p-5 rounded-2xl border shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] transition-all ${
                isDone
                  ? "bg-emerald-50/40 dark:bg-emerald-900/10 border-emerald-300 dark:border-emerald-700/50"
                  : "bg-white dark:bg-slate-800 border-amber-50 dark:border-amber-900/10"
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 shrink-0 rounded-full border border-amber-300 dark:border-amber-500 flex items-center justify-center text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-slate-100">{d.judul}</h3>
                    {d.sumber && <p className="text-[11px] text-gray-400 dark:text-gray-500">{d.sumber}</p>}
                  </div>
                </div>
                <button
                  onClick={() => toggleChecked(d.id)}
                  aria-label={isDone ? "Batalkan selesai" : "Tandai selesai"}
                  title={isDone ? "Batalkan selesai" : "Tandai selesai"}
                  className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center transition-all active:scale-95 ${
                    isDone
                      ? "bg-emerald-600 text-white"
                      : "text-slate-400 border border-slate-200 dark:border-slate-600 hover:border-emerald-400 hover:text-emerald-600"
                  }`}
                >
                  {isDone ? <CircleCheck className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                </button>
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
          )
        })}
      </div>
    </>
  )
}
