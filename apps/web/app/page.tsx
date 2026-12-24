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
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Peci/kopiah di kepala */}
      <path d="M26 11 C26 9 34 9 34 11 C38 11 38 9 38 11" />
      <path d="M26 13 L38 13" />
      {/* Kepala */}
      <circle cx="32" cy="16" r="2.5" />
      {/* Badan bersimpuh menghadap ke kanan */}
      <path d="M32 19 L34 25 C36 29 34 33 32 31" />
      <path d="M32 31 L34 39" />
      <path d="M30 31 L28 39" />
      {/* Tangan diangkat berdoa di depan (sisi kanan) */}
      <path d="M34 24 C38 22 42 24 40 28" />
      <path d="M38 22 C42 20 46 22 44 26" />
    </svg>
  )
}

function TajwidIcon({ className }: { className?: string }) {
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
      {/* 3 simbol Arab kecil berjajar horizontal di atas */}
      <circle cx="26" cy="30" r="1.5" />
      <path d="M30 28 L34 32" />
      <path d="M36 30 C38 28 40 30 38 32" />
      {/* Bingkai/mushaf/rak di bawah: palang horizontal + 3 garis vertikal */}
      <path d="M24 38 L40 38" />
      <path d="M24 48 L40 48" />
      <path d="M28 38 L28 48" />
      <path d="M32 38 L32 48" />
      <path d="M36 38 L36 48" />
    </svg>
  )
}

function AsbabunNuzulIcon({ className }: { className?: string }) {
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
      {/* Kaligrafi "اقرأ" di atas */}
      <path d="M28 16 L30 12" />
      <path d="M30 12 L34 14" />
      <path d="M34 14 L32 16" />
      <path d="M36 14 L38 12" />
      <path d="M33 10 L34 10" />
      {/* Buku terbuka bentuk V di bawah */}
      <path d="M24 28 C18 28 14 32 14 38 C14 44 18 48 24 48" />
      <path d="M40 28 C46 28 50 32 50 38 C50 44 46 48 40 48" />
      <path d="M32 28 V48" />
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
      </div>
    </main>
  )
}
