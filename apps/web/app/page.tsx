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
      {/* Peci/kopiah di atas kepala */}
      <path d="M26.7 13.3 L42.7 13.3" />
      {/* Kepala */}
      <ellipse cx="34.7" cy="16" rx="6.7" ry="5.3" />
      {/* Badan punggung melengkung menghadap kanan */}
      <path d="M29.3 24 Q24 29.3 21.3 37.3" />
      <path d="M21.3 37.3 L26.7 48" />
      {/* Tangan berdoa di depan */}
      <path d="M32 26.7 L40 40 L48 29.3" />
      {/* Kaki bersimpuh */}
      <path d="M18.7 48 L50.7 48" />
      <path d="M13.3 53.3 L21.3 48" />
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
      {/* Simbol Arab kiri: lingkaran kecil */}
      <circle cx="21.3" cy="21.3" r="2.7" />
      {/* Simbol Arab tengah: garis miring */}
      <path d="M26.7 26.7 L34.7 21.3" />
      {/* Simbol Arab kanan: lengkungan koma */}
      <path d="M40 24 Q42.7 18.7 45.3 24" />
      {/* Bingkai mushaf: garis horizontal atas */}
      <path d="M13.3 37.3 L50.7 37.3" />
      {/* Bingkai mushaf: garis horizontal bawah */}
      <path d="M10.7 53.3 L53.3 53.3" />
      {/* Garis vertikal 1 */}
      <path d="M24 37.3 L24 53.3" />
      {/* Garis vertikal 2 */}
      <path d="M32 37.3 L32 53.3" />
      {/* Garis vertikal 3 */}
      <path d="M40 37.3 L40 53.3" />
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
      {/* Kaligrafi atas: lengkungan awan */}
      <path d="M24 16 Q29.3 13.3 34.7 16" />
      {/* Kaligrafi tengah: guratan melengkung */}
      <path d="M24 24 Q29.3 29.3 34.7 24" />
      {/* Titik kiri */}
      <path d="M18.7 26.7 L21.3 26.7" />
      {/* Titik kanan */}
      <path d="M40 24 L42.7 24" />
      {/* Buku terbuka: halaman kiri */}
      <path d="M10.7 42.7 Q16 45.3 32 48" />
      {/* Buku terbuka: halaman kanan */}
      <path d="M53.3 42.7 Q48 45.3 32 48" />
      {/* Garis dasar buku */}
      <path d="M32 48 L32 53.3" />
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
