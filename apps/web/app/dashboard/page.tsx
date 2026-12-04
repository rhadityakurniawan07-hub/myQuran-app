import { Suspense } from "react"
import Link from "next/link"
import { useTranslation } from "next-translate" // placeholder, replace with i18n

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <svg className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v8m-6-2h6" />
          </svg>
          <span className="text-lg font-bold tracking-tight">myQuran</span>
        </div>
        <nav className="space-x-6">
          <Link href="/surah/1/Al-Fatihah" className="text-sm text-green-400 hover:text-green-300 transition-colors">
            Al-Fatihah
          </Link>
          <Link href="/search" className="text-sm text-green-400 hover:text-green-300 transition-colors">
            Cari Surah
          </Link>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6">
        {/* Hero Section */}
        <section className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2 text-white">Assalamu'alaikum</h1>
          <p className="text-muted text-lg">Aplikasi membaca Al-Qur'an dengan fokus dan minim distraksi</p>
          <div className="flex justify-center gap-4 mt-6">
            <button className="px-6 py-2 rounded-lg bg-green-600 hover:bg-green-500 text-white font-medium shadow-md transition-transform active:scale-95">
              Pilih Surah
            </button>
            <button className="px-6 py-2 rounded-lg bg-accent hover:bg-accent-500 text-white font-medium shadow-md transition-transform active:scale-95">
              Terakhir Dibaca
            </button>
          </div>
        </section>

        {/* Quick Links / Surah Selection */}
        <section className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          {["Al-Kahfi", "Yasin", "Ar-Rahman", "Al-Waqi'ah", "Al-Mulk"].map((name) => (
            <button key={name} className="px-4 py-3 rounded-lg bg-accent hover:bg-accent-500 text-white font-medium shadow-md transition-transform active:scale-95">
              {name}
            </button>
          ))}
        </section>

        {/* Search & Filter Bar */}
        <section className="mb-8">
          <div className="flex gap-2 mb-4">
            <input type="text" placeholder="Cari nama surah, nomor, atau arti..." className="flex-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-400" />
            <select className="px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-400">
              <option value="Nomor (1-114)">Urutkan: Nomor (1-114)</option>
            </select>
          </div>
          <div className="flex gap-4">
            <label className="text-sm font-medium text-gray-400">Kategori:</label>
            <select className="px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-400">
              <option value="Semua (114)">Semua (114)</option>
              <option value="Makkiyah">Makkiyah</option>
              <option value="Madaniyah">Madaniyah</option>
              <option value="Surah Pendek (120 Ayat)">Surah Pendek (120 Ayat)</option>
              <option value="Favorit (3)">Favorit (3)</option>
            </select>
          </div>
        </section>

        {/* Last Read Card */}
        <section className="bg-gray-800 p-6 rounded-xl border border-gray-700">
          <div className="flex items-start space-x-3">
            <span className="text-green-400 font-bold">Terakhir Dibaca</span>
            <div>
              <h3 className="font-bold text-lg">Al-Fatihah • Ayat 1</h3>
              <p className="text-sm text-gray-400">1. Al-Fatihah</p>
            </div>
          </div>
        </section>
      </main>
    </main>
  )
}
