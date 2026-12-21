import Link from "next/link"

function QuranIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M32 22c-6-4-13.5-4.5-20-1.5v25c6.5-3 14-2.5 20 1.5" />
      <path d="M32 22c6-4 13.5-4.5 20-1.5v25c-6.5-3-14-2.5-20 1.5" />
      <path d="M32 22v25" />
      <path
        d="M32 27.5l1.4 3.3 3.6.4-2.7 2.4.7 3.6-3-1.8-3 1.8.7-3.6-2.7-2.4 3.6-.4z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  )
}

function TasbihIcon({ className }: { className?: string }) {
  const beads: [number, number][] = [
    [45, 26], [43, 32.5], [38.5, 37], [32, 39], [25.5, 37], [20.7, 32.5],
    [19, 26], [20.7, 19.5], [25.5, 15], [32, 13], [38.5, 15], [43, 19.5],
  ]
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      {beads.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={2} />
      ))}
      <circle cx="32" cy="43" r="2.5" />
      <path d="M32 45.5V50" />
      <circle cx="32" cy="52" r="1.5" />
    </svg>
  )
}

export default function Page() {
  return (
    <main className="min-h-screen bg-[#fdfbf7] text-gray-900 dark:bg-slate-950 dark:text-slate-100 flex flex-col items-center justify-center px-6">
      <div className="flex items-start justify-center gap-14 sm:gap-24">
        <Link href="/quran" className="group flex flex-col items-center gap-4" aria-label="Buka Al Quran">
          <span className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full border border-emerald-300 dark:border-emerald-700/60 flex items-center justify-center text-emerald-700 dark:text-emerald-300 bg-white/60 dark:bg-slate-900/40 backdrop-blur-sm shadow-sm transition-all duration-200 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-900/20 group-hover:-translate-y-1 group-active:scale-95">
            <QuranIcon className="w-14 h-14 sm:w-16 sm:h-16" />
          </span>
          <span className="font-semibold text-base sm:text-lg">Al Quran</span>
        </Link>

        <Link href="/zikir" className="group flex flex-col items-center gap-4" aria-label="Buka Zikir">
          <span className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full border border-emerald-300 dark:border-emerald-700/60 flex items-center justify-center text-emerald-700 dark:text-emerald-300 bg-white/60 dark:bg-slate-900/40 backdrop-blur-sm shadow-sm transition-all duration-200 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-900/20 group-hover:-translate-y-1 group-active:scale-95">
            <TasbihIcon className="w-14 h-14 sm:w-16 sm:h-16" />
            <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-red-500" />
          </span>
          <span className="font-semibold text-base sm:text-lg">Zikir</span>
        </Link>
      </div>
    </main>
  )
}
