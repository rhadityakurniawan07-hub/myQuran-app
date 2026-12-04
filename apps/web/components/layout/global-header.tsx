import Link from "next/link"

export default function GlobalHeader() {
  return (
    <header className="bg-gray-800 border-b border-gray-700 px-6 py-4 sticky top-0 z-10">
      {/* Logo: Ikon buku hijau + nama aplikasi */}
      <div className="flex items-center gap-3">
        <svg className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v8m-6-2h6" />
        </svg>
        <span className="text-lg font-bold tracking-tight">myQuran</span>
      </div>

      {/* Middle Toggle Button - Pilih Surah (active, green bg) */}
      <div className="space-x-4">
        <button className="px-5 py-2 rounded-lg bg-green-600 hover:bg-green-500 text-white font-medium shadow-md transition-transform active:scale-95">
          Pilih Surah
        </button>
        <button className="px-5 py-2 rounded-lg bg-red-500 hover:bg-red-500 text-white font-medium shadow-md transition-transform active:scale-95">
          Niyyah
        </button>
      </div>

      {/* Right Toggle Button - Mode Terang (sun icon + text) */}
      <div className="relative">
        <svg className="w-6 h-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 18l-7-7 7-7" />
        </svg>
        <span className="absolute bottom-1 left-3 text-sm font-semibold text-yellow-200">Mode Terang</span>
      </div>
    </header>
  )
}
