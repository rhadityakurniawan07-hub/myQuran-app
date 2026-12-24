import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import AsbabunNuzulClient from "./asbabun-nuzul-client"

const arabFont = "'Amiri', 'Scheherazade New', serif"

export default function AsbabunNuzulPage() {
  return (
    <main className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#f7f6f1] text-[#1e2a22] dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
        <div className="mb-4 flex items-center gap-1">
          <Link
            href="/"
            className="rounded-xl p-2 transition-colors hover:bg-[#e8e7e1] dark:hover:bg-emerald-900/20"
            aria-label="Kembali ke menu utama"
          >
            <ChevronLeft className="h-5 w-5 text-[#1b3d28] dark:text-emerald-400" />
          </Link>
          <span className="text-sm font-medium text-[#667068] dark:text-slate-400">Menu Utama</span>
        </div>

        <section className="relative mb-8 overflow-hidden rounded-[24px] bg-[#1b3d28] px-4 py-10 text-center text-white sm:px-6 sm:py-16">
          <svg
            className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 text-white/10"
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

          <p dir="rtl" className="relative mb-4 text-3xl sm:text-4xl" style={{ fontFamily: arabFont }}>
            ????????? ??????????
          </p>
          <h1 className="relative mx-auto max-w-2xl font-serif text-3xl font-bold leading-tight sm:text-4xl">
            Asbabun Nuzul — Sebab Turunnya Wahyu
          </h1>
          <p className="relative mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#d2dfd3] sm:text-base">
            Telusuri riwayat sebab turunnya ayat Al-Qur&apos;an untuk memahami konteks dan hikmah di balik wahyu.
          </p>
        </section>

        <AsbabunNuzulClient />
      </div>
    </main>
  )
}
