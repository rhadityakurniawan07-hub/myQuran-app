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
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M 12.5 18.5
                 V 5.4
                 C 12.5 4.5 13.7 4.5 13.7 5.4
                 V 9.8
                 C 13.7 10.4 15.3 10.4 15.3 9.8
                 V 4.6
                 C 15.3 3.7 16.5 3.7 16.5 4.6
                 V 9.8
                 C 16.5 10.4 18.1 10.4 18.1 9.8
                 V 5.4
                 C 18.1 4.5 19.3 4.5 19.3 5.4
                 V 9.8
                 C 19.3 10.8 20.1 11.2 20.5 10.6
                 L 20.9 10.2
                 V 9.8
                 C 20.9 8.9 22.1 8.9 22.1 9.8
                 V 17.2
                 C 22.1 19.6 20.2 20.8 16.8 20.8
                 C 14.1 20.8 12.5 20.0 12.5 18.5
                 Z" />
      {/* Garis lipatan telapak tangan kanan */}
      <path d="M 19.5 15.0 C 18.0 15.2 16.8 16.0 16.2 17.4" />

      {/* Tangan Kiri (cerminan simetris) */}
      <g transform="translate(24, 0) scale(-1, 1)">
        <path d="M 12.5 18.5
                  V 5.4
                  C 12.5 4.5 13.7 4.5 13.7 5.4
                  V 9.8
                  C 13.7 10.4 15.3 10.4 15.3 9.8
                  V 4.6
                  C 15.3 3.7 16.5 3.7 16.5 4.6
                  V 9.8
                  C 16.5 10.4 18.1 10.4 18.1 9.8
                  V 5.4
                  C 18.1 4.5 19.3 4.5 19.3 5.4
                  V 9.8
                  C 19.3 10.8 20.1 11.2 20.5 10.6
                  L 20.9 10.2
                  V 9.8
                  C 20.9 8.9 22.1 8.9 22.1 9.8
                  V 17.2
                  C 22.1 19.6 20.2 20.8 16.8 20.8
                  C 14.1 20.8 12.5 20.0 12.5 18.5
                  Z" />
                <path d="M 19.5 15.0 C 18.0 15.2 16.8 16.0 16.2 17.4" />
              </g>
    </svg>
  )
}

function TajwidIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 5v16" />
      <path d="M16 13h2" />
      <path d="M16 9h2" />
      <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />
      <path d="M6 13h2" />
      <path d="M6 9h2" />
    </svg>
  )
}

function AsbabunNuzulIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 12h-5" />
      <path d="M15 8h-5" />
      <path d="M19 17V5a2 2 0 0 0-2-2H4" />
      <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
    </svg>
  )
}

function HadithIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      <path d="M8 7h8" />
      <path d="M8 11h8" />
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

        <Link href="/tajwid" className="group flex flex-col items-center gap-4" aria-label="Buka Hukum Tajwid">
          <span className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border border-emerald-300 dark:border-emerald-700/60 flex items-center justify-center text-emerald-700 dark:text-emerald-300 bg-white/60 dark:bg-slate-900/40 backdrop-blur-sm shadow-sm transition-all duration-200 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-900/20 group-hover:-translate-y-1 group-active:scale-95">
            <TajwidIcon className="w-14 h-14 sm:w-16 sm:h-16" />
          </span>
          <span className="font-semibold text-base sm:text-lg">Hukum Tajwid</span>
        </Link>

        <Link href="/asbabun-nuzul" className="group flex flex-col items-center gap-4" aria-label="Buka Asbabun Nuzul">
          <span className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border border-emerald-300 dark:border-emerald-700/60 flex items-center justify-center text-emerald-700 dark:text-emerald-300 bg-white/60 dark:bg-slate-900/40 backdrop-blur-sm shadow-sm transition-all duration-200 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-900/20 group-hover:-translate-y-1 group-active:scale-95">
            <AsbabunNuzulIcon className="w-14 h-14 sm:w-16 sm:h-16" />
          </span>
          <span className="font-semibold text-base sm:text-lg">Asbabun Nuzul</span>
        </Link>
        <Link href="/hadith" className="group flex flex-col items-center gap-4" aria-label="Buka Hadis">
          <span className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border border-emerald-300 dark:border-emerald-700/60 flex items-center justify-center text-emerald-700 dark:text-emerald-300 bg-white/60 dark:bg-slate-900/40 backdrop-blur-sm shadow-sm transition-all duration-200 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-900/20 group-hover:-translate-y-1 group-active:scale-95">
            <HadithIcon className="w-14 h-14 sm:w-16 sm:h-16" />
          </span>
          <span className="font-semibold text-base sm:text-lg">Hadis</span>
        </Link>
      </div>
    </main>
  )
}
