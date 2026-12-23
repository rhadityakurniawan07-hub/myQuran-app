import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import AnalisisTajwid from "./analisis"

export default function TajwidPage() {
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

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-8">
          Hukum Tajwid
        </h1>

        <AnalisisTajwid />
      </section>
    </main>
  )
}
