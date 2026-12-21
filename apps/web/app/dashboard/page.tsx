"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useStore } from "@/store/use-audio-store"
import { Search, ArrowRight, Moon, Star, Bookmark, X } from "lucide-react"

const QUICK_LINKS = [
  { name: "Al-Kahfi", id: 18 },
  { name: "Yasin", id: 36 },
  { name: "Ar-Rahman", id: 55 },
  { name: "Al-Waqi'ah", id: 56 },
  { name: "Al-Mulk", id: 67 },
]

// Islamic geometric pattern background (subtle, transparent)
const ISLAMIC_PATTERN = `data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23047857' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM40 30v-4h-4v4-5h4v4h-4v4h4v4h-4v4h-4v-4h4v-4h-4v-4h-4v-4h4V30zm0-14h-4v4h-4v4h4v4h4v4h-4v4h-4v-4h4v-4h-4v-4h-4v-4h4V16zM20 30v-4h-4v4-5h4v4h-4v4h4v4h-4v4h-4v-4h4v-4h-4v-4h-4v-4h4V30zm0-14h-4v4h-4v4h4v4h4v4h-4v4h-4v-4h4v-4h-4v-4h-4v-4h4V16zM12 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM4 22v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM44 18v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM2 38v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM58 22v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM30 6v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM6 14v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM54 10v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E`

export default function Dashboard() {
  const [surahs, setSurahs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState("")
  const [kategori, setKategori] = useState("Semua")

  const { bookmarks, removeBookmark } = useStore()
  const router = useRouter()

  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    if (!API_URL) {
      setError("NEXT_PUBLIC_API_URL belum dikonfigurasi. Set env var di .env.local.")
      setLoading(false)
      return
    }
    fetch(`${API_URL}/api/surahs`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data: any[]) => {
        setSurahs(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(`Gagal memuat surah dari ${API_URL}. Pastikan server API berjalan. (${err.message})`)
        setSurahs([])
        setLoading(false)
      })
  }, [])

  const filtered = surahs
    .filter((s) => {
      if (query) {
        const q = query.toLowerCase()
        return (
          s.nomor.toString().includes(q) ||
          s.nama_latin.toLowerCase().includes(q) ||
          s.nama_arab.toLowerCase().includes(q) ||
          (s.arti ?? "").toLowerCase().includes(q)
        )
      }
      return true
    })
    .filter((s) => {
      if (kategori === "Makkiyah") return s.jenis_wahyu === "Makkiyah"
      if (kategori === "Madaniyah") return s.jenis_wahyu === "Madaniyah"
      if (kategori === "Surah Pendek (120 Ayat)") return s.jumlah_ayat <= 120
      if (kategori === "Favorit (3)") return QUICK_LINKS.some((q) => q.id === s.nomor)
      return true
    })

  const latest = bookmarks[0]

  if (loading) {
    return (
      <main className="min-h-screen bg-[#fdfbf7] text-gray-900 dark:bg-slate-950 dark:text-slate-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-900 dark:text-slate-100">Memuat daftar surah...</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#fdfbf7] text-gray-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Islamic geometric pattern background */}
      <div
        className="fixed inset-0 -z-10 opacity-30 dark:opacity-10 pointer-events-none"
        style={{ backgroundImage: `url("${ISLAMIC_PATTERN}")` }}
      ></div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 text-red-700 dark:text-red-300 text-sm">
            {error}
          </div>
        )}

        {/* Hero Section */}
        <section className="mb-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Moon className="w-5 h-5 text-amber-500 dark:text-amber-400" />
            <Star className="w-5 h-5 text-amber-500 dark:text-amber-400" />
          </div>
          <h1 dir="rtl" className="text-5xl font-bold mb-4 text-emerald-700 dark:text-emerald-300" style={{ fontFamily: "'Amiri', 'Scheherazade New', serif" }}>
            السَّلَامُ عَلَيْكُمْ
          </h1>
          <div className="h-[1px] w-24 bg-emerald-200 dark:bg-emerald-800/30 mx-auto mb-4" />
          <p className="text-lg text-slate-600 dark:text-slate-400">Aplikasi membaca Al-Qur&#39;an dengan fokus dan minim distraksi</p>
        </section>

        {/* Quick Links */}
        <section className="mb-8">
          <h2 className="text-lg font-bold mb-4 text-gray-900 dark:text-slate-100 flex items-center gap-2">
            <span className="w-1 h-4 bg-amber-500 dark:bg-amber-400 rounded-full" />
            Surah Pilihan
          </h2>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {QUICK_LINKS.map((link) => (
              <Link
                key={link.id}
                href={`/surah/${link.id}`}
                className="px-5 py-2.5 rounded-2xl bg-white dark:bg-slate-800 border border-emerald-100 dark:border-emerald-900/20 text-emerald-700 dark:text-emerald-300 font-medium shadow-sm hover:bg-emerald-50 dark:hover:bg-emerald-900/20 hover:-translate-y-0.5 transition-all active:scale-95 whitespace-nowrap"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </section>

        {/* Search & Filter Bar */}
        <section className="mb-8">
          <div className="flex gap-2 mb-4 flex-wrap max-w-xl mx-auto">
            <div className="flex-1 min-w-[200px] relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-500 group-focus-within:text-emerald-700 dark:text-emerald-400" />
              <input
                type="text"
                placeholder="Cari nama surah, nomor, atau arti..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-emerald-100 dark:border-emerald-900/20 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 text-gray-900 dark:text-white transition-all"
              />
            </div>
            <select
              value={kategori}
              onChange={(e) => setKategori(e.target.value)}
              className="pl-4 pr-10 py-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-emerald-100 dark:border-emerald-900/20 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 text-gray-900 dark:text-white transition-all appearance-none cursor-pointer"
            >
              <option value="Semua">Semua ({surahs.length})</option>
              <option value="Makkiyah">Makkiyah</option>
              <option value="Madaniyah">Madaniyah</option>
              <option value="Surah Pendek (120 Ayat)">Surah Pendek &lt;=120 Ayat</option>
              <option value="Favorit (3)">Favorit (3)</option>
            </select>
          </div>
        </section>

        {/* Ayat yang Ditandai */}
        <section className="mb-8">
          <div
            role="button"
            tabIndex={0}
            onClick={() => latest && router.push(`/surah/${latest.surahNumber}#ayat-${latest.ayahNumber}`)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && latest) router.push(`/surah/${latest.surahNumber}#ayat-${latest.ayahNumber}`)
            }}
            className={`bg-gradient-to-br from-amber-50 to-white dark:from-amber-900/20 dark:to-slate-800 border border-amber-100 dark:border-amber-900/20 p-6 rounded-2xl shadow-sm transition-all ${
              latest ? "cursor-pointer hover:shadow-md hover:-translate-y-0.5" : ""
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 shrink-0 rounded-xl bg-amber-100 dark:bg-amber-900/20 flex items-center justify-center text-amber-600 dark:text-amber-400 shadow-sm">
                <Bookmark className="w-5 h-5" fill={latest ? "currentColor" : "none"} />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-lg text-gray-900 dark:text-slate-100">Ayat yang Ditandai</h3>
                {latest ? (
                  <>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Surah {latest.surahName} ({latest.surahNumber}) • Ayat {latest.ayahNumber}
                    </p>
                    <p
                      dir="rtl"
                      className="mt-1 text-right text-lg text-gray-900 dark:text-slate-100 truncate"
                      style={{ fontFamily: "'Amiri', 'Scheherazade New', serif" }}
                    >
                      {latest.arabicText}
                    </p>
                  </>
                ) : (
                  <p className="text-sm text-slate-600 dark:text-slate-400">Belum ada ayat yang ditandai</p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Ayat Ditandai */}
        {bookmarks.length > 0 && (
          <section className="mb-8">
            <h2 className="text-lg font-bold mb-4 text-gray-900 dark:text-slate-100 flex items-center gap-2">
              <span className="w-1 h-4 bg-amber-500 dark:bg-amber-400 rounded-full" />
              Daftar Ayat Ditandai ({bookmarks.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {bookmarks.map((b) => (
                <div
                  key={`${b.surahNumber}:${b.ayahNumber}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => router.push(`/surah/${b.surahNumber}#ayat-${b.ayahNumber}`)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") router.push(`/surah/${b.surahNumber}#ayat-${b.ayahNumber}`)
                  }}
                  className="cursor-pointer bg-white dark:bg-slate-800 border border-amber-100 dark:border-amber-900/20 rounded-2xl p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-sm text-gray-900 dark:text-slate-100">
                        {b.surahName}{" "}
                        <span className="text-emerald-600 dark:text-emerald-400">• Surah {b.surahNumber}</span>
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Ayat {b.ayahNumber}</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        removeBookmark(b.surahNumber, b.ayahNumber)
                      }}
                      aria-label="Hapus penanda ayat"
                      title="Hapus penanda"
                      className="w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-slate-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 transition-all active:scale-95"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <p
                    dir="rtl"
                    className="mt-2 text-right text-lg text-gray-900 dark:text-slate-100 truncate"
                    style={{ fontFamily: "'Amiri', 'Scheherazade New', serif" }}
                  >
                    {b.arabicText}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Daftar Surah Grid */}
        <section>
          <h2 className="text-lg font-bold mb-6 text-gray-900 dark:text-slate-100 flex items-center gap-2">
            <span className="w-1 h-4 bg-amber-500 dark:bg-amber-400 rounded-full" />
            Daftar Surah ({filtered.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((s) => (
              <Link
                key={s.nomor}
                href={`/surah/${s.nomor}`}
                className="bg-white dark:bg-slate-800 border border-emerald-50 dark:border-emerald-900/10 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-700 dark:text-emerald-300 font-bold text-sm group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                    {s.nomor}
                  </div>
                  <ArrowRight className="w-4 h-4 text-emerald-400 group-hover:text-emerald-600 transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-slate-100 mb-1">{s.nama_latin}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{s.arti ?? "-"}</p>
                <p className="text-xl font-medium arabic-font text-right text-gray-900 dark:text-slate-100" style={{ fontFamily: "'Amiri', 'Scheherazade New', serif" }}>
                  {s.nama_arab}
                </p>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>{s.jenis_wahyu}</span>
                  <span>{s.jumlah_ayat} Ayat</span>
                </div>
                <div className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <ArrowRight className="w-4 h-4 text-emerald-500" />
                  <span className="text-sm text-slate-600 dark:text-slate-400 font-medium">Buka Surah</span>
                </div>
              </Link>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-16">
              <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center mx-auto mb-4 text-emerald-500">
                <Search className="w-6 h-6" />
              </div>
              <p className="text-lg text-slate-600 dark:text-slate-400 font-medium">Tidak ada surah yang ditemukan</p>
              <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">Coba gunakan kata kunci lain atau ubah filter kategori</p>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
