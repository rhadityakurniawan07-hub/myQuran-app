"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useStore } from "@/store/use-audio-store"
import { Search, ChevronLeft, X } from "lucide-react"

const QUICK_LINKS = [
  { name: "Al-Kahfi", id: 18 },
  { name: "Yasin", id: 36 },
  { name: "Ar-Rahman", id: 55 },
  { name: "Al-Waqi'ah", id: 56 },
  { name: "Al-Mulk", id: 67 },
]

// 9 surah utama yang ditampilkan default (urutan tampil mengikuti daftar ini)
const FEATURED = [1, 2, 3, 18, 36, 55, 56, 67, 112]

const arabFont = "'Amiri', 'Scheherazade New', serif"

export default function QuranPage() {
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

  const showingFeatured = !query && kategori === "Semua"
  const displayed = showingFeatured
    ? FEATURED.map((n) => surahs.find((s) => s.nomor === n)).filter(Boolean)
    : filtered

  if (loading) {
    return (
      <main className="min-h-screen bg-[#f7f6f1] text-[#1e2a22] dark:bg-slate-950 dark:text-slate-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-4 border-[#1b3d28] dark:border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <p>Memuat daftar surah...</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#f7f6f1] text-[#1e2a22] dark:bg-slate-950 dark:text-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center gap-1 mb-4">
          <Link
            href="/"
            className="p-2 rounded-xl hover:bg-[#e8e7e1] dark:hover:bg-emerald-900/20 transition-colors"
            aria-label="Kembali ke menu utama"
          >
            <ChevronLeft className="w-5 h-5 text-[#1b3d28] dark:text-emerald-400" />
          </Link>
          <span className="text-sm font-medium text-[#667068] dark:text-slate-400">Menu Utama</span>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 text-red-700 dark:text-red-300 text-sm">
            {error}
          </div>
        )}

        {/* Banner Hero */}
        <section className="relative overflow-hidden rounded-[24px] bg-[#1b3d28] text-white px-6 py-12 sm:py-16 text-center mb-8">
          <svg
            className="absolute -top-10 -right-10 w-64 h-64 text-white/10 pointer-events-none"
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

          <p dir="rtl" className="relative text-3xl sm:text-4xl mb-4" style={{ fontFamily: arabFont }}>
            السَّلَامُ عَلَيْكُمْ
          </p>
          <h1 className="relative font-serif text-3xl sm:text-4xl font-bold max-w-xl mx-auto leading-tight">
            Baca Al-Quran dengan Fokus &amp; Tenang
          </h1>
          <p className="relative text-sm sm:text-base text-[#d2dfd3] mt-3 max-w-lg mx-auto leading-relaxed">
            Nikmati pengalaman membaca Al-Qur&#39;an 30 Juz dan Dzikir Pagi &amp; Petang yang bersih, nyaman di mata, dan
            bebas distraksi.
          </p>
        </section>

        {/* Surah Pilihan & Pencarian */}
        <section className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-8">
          <div className="min-w-0">
            <h2 className="font-serif text-xl font-bold text-[#1e2a22] dark:text-slate-100 mb-3">Surah Pilihan</h2>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {QUICK_LINKS.map((link) => (
                <Link
                  key={link.id}
                  href={`/surah/${link.id}`}
                  className="px-4 py-2 rounded-full bg-[#e8e7e1] dark:bg-slate-800 text-[#1e2a22] dark:text-emerald-300 text-sm font-medium hover:bg-[#dcd9d0] dark:hover:bg-slate-700 transition-all active:scale-95 whitespace-nowrap"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667068]" />
              <input
                type="text"
                placeholder="Cari surah, nomor, atau arti..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-56 sm:w-64 pl-9 pr-4 py-2.5 rounded-full bg-white dark:bg-slate-800 border border-[#dfddd5] dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1b3d28]/30 focus:border-[#1b3d28] text-[#1e2a22] dark:text-white text-sm transition-all"
              />
            </div>
            <select
              value={kategori}
              onChange={(e) => setKategori(e.target.value)}
              className="pl-4 pr-8 py-2.5 rounded-full bg-[#e8e7e1] dark:bg-slate-800 border border-transparent dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1b3d28]/30 text-[#1e2a22] dark:text-white text-sm appearance-none cursor-pointer"
            >
              <option value="Semua">Semua ({surahs.length})</option>
              <option value="Makkiyah">Makkiyah</option>
              <option value="Madaniyah">Madaniyah</option>
              <option value="Surah Pendek (120 Ayat)">Surah Pendek &lt;=120 Ayat</option>
              <option value="Favorit (3)">Favorit (3)</option>
            </select>
          </div>
        </section>

        {/* Daftar Ayat Ditandai */}
        {bookmarks.length > 0 && (
          <section className="mb-8">
            <h2 className="font-serif text-xl font-bold mb-4 text-[#1e2a22] dark:text-slate-100">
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
                  className="cursor-pointer bg-[#f3f2ec] dark:bg-slate-800 border border-[#dfddd5] dark:border-slate-700 rounded-2xl p-4 hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-sm text-[#1e2a22] dark:text-slate-100">
                        {b.surahName}{" "}
                        <span className="text-[#1b3d28] dark:text-emerald-400 font-medium">• Surah {b.surahNumber}</span>
                      </p>
                      <p className="text-xs text-[#667068] dark:text-slate-400">Ayat {b.ayahNumber}</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        removeBookmark(b.surahNumber, b.ayahNumber)
                      }}
                      aria-label="Hapus penanda ayat"
                      title="Hapus penanda"
                      className="w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-[#667068] hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 transition-all active:scale-95"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <p
                    dir="rtl"
                    className="mt-2 text-right text-lg text-[#1e2a22] dark:text-slate-100 truncate"
                    style={{ fontFamily: arabFont }}
                  >
                    {b.arabicText}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Daftar Surah */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-serif text-xl font-bold text-[#1e2a22] dark:text-slate-100">Daftar Surah</h2>
            <span className="text-xs text-[#667068] dark:text-slate-400">
              Menampilkan {displayed.length} surah{showingFeatured ? " utama" : ""}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {displayed.map((s: any) => (
              <Link
                key={s.nomor}
                href={`/surah/${s.nomor}`}
                className="bg-[#f2f1eb] dark:bg-slate-800 border border-[#dfddd5] dark:border-slate-700 rounded-2xl p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-8 h-8 shrink-0 rounded-full bg-[#e4e2da] dark:bg-slate-700 flex items-center justify-center text-xs font-semibold text-[#1e2a22] dark:text-slate-200">
                      {s.nomor}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-bold text-[#1e2a22] dark:text-slate-100 truncate">{s.nama_latin}</h3>
                      <p className="text-xs text-[#667068] dark:text-slate-400 truncate">{s.arti ?? "-"}</p>
                    </div>
                  </div>
                  <p
                    className="shrink-0 text-2xl leading-tight text-[#1b3d28] dark:text-emerald-300"
                    style={{ fontFamily: arabFont }}
                  >
                    {s.nama_arab}
                  </p>
                </div>

                <div className="border-t border-[#dfddd5] dark:border-slate-700 mt-4 pt-3 flex items-center justify-between text-xs text-[#667068] dark:text-slate-400">
                  <span>{s.jenis_wahyu}</span>
                  <span>{s.jumlah_ayat} Ayat</span>
                </div>
              </Link>
            ))}
          </div>

          {displayed.length === 0 && (
            <div className="text-center py-16">
              <div className="w-12 h-12 rounded-full bg-[#e8e7e1] dark:bg-slate-800 flex items-center justify-center mx-auto mb-4 text-[#1b3d28] dark:text-emerald-400">
                <Search className="w-6 h-6" />
              </div>
              <p className="text-lg text-[#1e2a22] dark:text-slate-300 font-medium">Tidak ada surah yang ditemukan</p>
              <p className="text-sm text-[#667068] dark:text-slate-400 mt-1">
                Coba gunakan kata kunci lain atau ubah filter kategori
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
