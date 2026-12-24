import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import AnalisisTajwid from "./analisis"

export default function TajwidPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-900 dark:bg-[#0b1220] dark:text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035] dark:opacity-[0.07]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%2310b981' stroke-width='0.8'%3E%3Cpath d='M30 2 L38 10 L30 18 L22 10 Z'/%3E%3Cpath d='M30 42 L38 50 L30 58 L22 50 Z'/%3E%3Cpath d='M2 30 L10 22 L18 30 L10 38 Z'/%3E%3Cpath d='M42 30 L50 22 L58 30 L50 38 Z'/%3E%3Ccircle cx='30' cy='30' r='6'/%3E%3Cpath d='M10 10 L18 10 L10 18 Z M50 10 L42 10 L50 18 Z M10 50 L18 50 L10 42 Z M50 50 L42 50 L50 42 Z'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-400/10" />
      <div aria-hidden="true" className="pointer-events-none absolute top-40 -left-16 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl dark:bg-amber-300/10" />

      <section className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 rounded-xl border border-slate-200/70 bg-white/70 px-3 py-2 text-sm font-medium text-slate-600 backdrop-blur transition hover:bg-white hover:text-slate-900 dark:border-slate-700/60 dark:bg-slate-900/50 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          <ChevronLeft className="h-4 w-4" />
          Kembali
        </Link>

        <div className="mb-8 max-w-2xl">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-emerald-50/80 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Belajar Tajwid Interaktif
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Hukum <span className="text-emerald-600 dark:text-emerald-400">Tajwid</span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            Telusuri hukum tajwid per ayat, lihat rincian tiap kata, dan pahami aturan bacaannya dengan tampilan yang nyaman.
          </p>
        </div>

        <AnalisisTajwid />
      </section>
    </main>
  )
}
