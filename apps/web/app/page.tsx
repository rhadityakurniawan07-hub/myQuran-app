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

function MuratalIcon({ className }: { className?: string }) {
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
      <path d="M32 37c-5.5-3.5-11.5-4-17-1.8v15c5.5-2.2 11.5-1.7 17 1.8" />
      <path d="M32 37c5.5-3.5 11.5-4 17-1.8v15c-5.5-2.2-11.5-1.7-17 1.8" />
      <path d="M32 37v15" />
      <path strokeWidth={2.5} d="M24 25v7" />
      <path strokeWidth={2.5} d="M28 21v11" />
      <path strokeWidth={2.5} d="M32 16v16" />
      <path strokeWidth={2.5} d="M36 21v11" />
      <path strokeWidth={2.5} d="M40 25v7" />
    </svg>
  )
}

function DoaIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Kepala */}
      <circle cx="11" cy="6" r="2.3" />
      {/* Punggung dan posisi duduk */}
      <path d="M9 10.5 C8 12 8 15 8.5 18 L18.5 18 C19.7 18 20.2 16.8 19.5 15.8 C19 15 17.8 14.8 16.2 14.8 H12.2" />
      {/* Lengan terangkat ke depan */}
      <path d="M10.8 10.8 C10.8 13 11.8 14.5 12.8 14.5 C13.8 14.5 15.8 12.8 17.5 11.2" />
      {/* Tangan / kitab kecil di depan */}
      <path d="M16.4 9.6 L19 11.2 L17.5 13.2 L15 11.5 Z" />
    </svg>
  )
}

export default function Page() {
  return (
    <main className="min-h-screen bg-[#fdfbf7] text-gray-900 dark:bg-slate-950 dark:text-slate-100 flex flex-col items-center justify-center px-6">
      <h1 className="mb-10 font-serif text-xl font-bold">Pendamping Ibadah</h1>
      <div className="flex flex-wrap items-start justify-center gap-x-6 gap-y-8 sm:gap-16 lg:gap-24">
        <Link href="/quran" className="group flex flex-col items-center gap-4" aria-label="Buka Al Quran">
          <span className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full border border-emerald-300 dark:border-emerald-700/60 flex items-center justify-center text-emerald-700 dark:text-emerald-300 bg-white/60 dark:bg-slate-900/40 backdrop-blur-sm shadow-sm transition-all duration-200 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-900/20 group-hover:-translate-y-1 group-active:scale-95">
            <QuranIcon className="w-14 h-14 sm:w-16 sm:h-16" />
          </span>
          <span className="font-semibold text-base sm:text-lg">Al-Qur&apos;an</span>
        </Link>

        <Link href="/zikir" className="group flex flex-col items-center gap-4" aria-label="Buka Zikir">
          <span className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border border-emerald-300 dark:border-emerald-700/60 flex items-center justify-center text-emerald-700 dark:text-emerald-300 bg-white/60 dark:bg-slate-900/40 backdrop-blur-sm shadow-sm transition-all duration-200 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-900/20 group-hover:-translate-y-1 group-active:scale-95">
            <TasbihIcon className="w-14 h-14 sm:w-16 sm:h-16" />
          </span>
          <span className="font-semibold text-base sm:text-lg">Dzikir</span>
        </Link>

        <Link href="/murottal" className="group flex flex-col items-center gap-4" aria-label="Buka Muratal">
          <span className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border border-emerald-300 dark:border-emerald-700/60 flex items-center justify-center text-emerald-700 dark:text-emerald-300 bg-white/60 dark:bg-slate-900/40 backdrop-blur-sm shadow-sm transition-all duration-200 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-900/20 group-hover:-translate-y-1 group-active:scale-95">
            <MuratalIcon className="w-14 h-14 sm:w-16 sm:h-16" />
          </span>
          <span className="font-semibold text-base sm:text-lg">Muratal</span>
        </Link>

        <Link href="/doa" className="group flex flex-col items-center gap-4" aria-label="Buka Doa">
          <span className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border border-emerald-300 dark:border-emerald-700/60 flex items-center justify-center text-emerald-700 dark:text-emerald-300 bg-white/60 dark:bg-slate-900/40 backdrop-blur-sm shadow-sm transition-all duration-200 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-900/20 group-hover:-translate-y-1 group-active:scale-95">
            <DoaIcon className="w-14 h-14 sm:w-16 sm:h-16" />
          </span>
          <span className="font-semibold text-base sm:text-lg">Doa</span>
        </Link>
      </div>
    </main>
  )
}
