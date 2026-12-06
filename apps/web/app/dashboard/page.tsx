"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useStore } from "@/store/use-audio-store"
import { Search, Filter, Clock, Heart, ArrowRight } from "lucide-react"

const QUICK_LINKS = [
  { name: "Al-Kahfi", id: 18 },
  { name: "Yasin", id: 36 },
  { name: "Ar-Rahman", id: 55 },
  { name: "Al-Waqi'ah", id: 56 },
  { name: "Al-Mulk", id: 67 },
]

export default function Dashboard() {
  const [surahs, setSurahs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState("")
  const [kategori, setKategori] = useState("Semua")
  const [urutan, setUrutan] = useState("Nomor (1-114)")

  const { lastSurah, lastAyah } = useStore()

  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001"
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
    .sort((a, b) => {
      if (urutan === "Nomor (1-114)") return a.nomor - b.nomor
      return a.nomor - b.nomor
    })

  if (loading) {
    return (
      <main className="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
          <p>Memuat daftar surah...</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
      <div className="max-w-7xl mx-auto px-6 py-6">
        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-900/20 border border-red-500/30 text-red-400 text-sm">
            {error}
          </div>
        )}
        {/* Hero Section */}
        <section className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">Assalamualaikum</h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">Aplikasi membaca Al-Qur&#39;an dengan fokus dan minim distraksi</p>
          <div className="flex justify-center gap-4 mt-6">
            <button className="px-6 py-2 rounded-lg bg-green-600 hover:bg-green-500 text-gray-900 dark:text-white font-medium shadow-md transition-transform active:scale-95">
              Pilih Surah
            </button>
            <button className="px-6 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-600 text-gray-900 dark:text-white font-medium shadow-md transition-transform active:scale-95 dark:hover:bg-gray-600">
              Terakhir Dibaca
            </button>
          </div>
        </section>

        {/* Quick Links */}
        <section className="mb-8">
          <h2 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Surah Pilihan</h2>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {QUICK_LINKS.map((link) => (
              <Link
                key={link.id}
                href={`/surah/${link.id}`}
                className="px-4 py-3 rounded-lg bg-white dark:bg-gray-800 hover:bg-green-600 text-gray-900 dark:text-white font-medium shadow-md transition-transform active:scale-95 whitespace-nowrap dark:hover:bg-green-600"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </section>

        {/* Search & Filter Bar */}
        <section className="mb-8">
          <div className="flex gap-2 mb-4 flex-wrap">
            <input
              type="text"
              placeholder="Cari nama surah, nomor, atau arti..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 min-w-[200px] px-4 py-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-400 text-gray-900 dark:text-white"
            />
            <select
              value={kategori}
              onChange={(e) => setKategori(e.target.value)}
              className="px-4 py-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-400 text-gray-900 dark:text-white"
            >
              <option value="Semua">Semua ({surahs.length})</option>
              <option value="Makkiyah">Makkiyah</option>
              <option value="Madaniyah">Madaniyah</option>
              <option value="Surah Pendek (120 Ayat)">Surah Pendek &lt;=120 Ayat</option>
              <option value="Favorit (3)">Favorit (3)</option>
            </select>
            <select
              value={urutan}
              onChange={(e) => setUrutan(e.target.value)}
              className="px-4 py-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-400 text-gray-900 dark:text-white"
            >
              <option value="Nomor (1-114)">Urutkan: Nomor (1-114)</option>
            </select>
          </div>
        </section>

        {/* Last Read Card */}
        <section className="mb-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
            <div className="flex items-start space-x-3">
              <Clock className="w-5 h-5 text-green-400 mt-0.5" />
              <div>
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">Terakhir Dibaca</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Surah {lastSurah} • Ayat {lastAyah}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Daftar Surah Grid */}
        <section>
          <h2 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Daftar Surah ({filtered.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((s) => (
              <Link
                key={s.nomor}
                href={`/surah/${s.nomor}`}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-green-500/50 transition-colors dark:border-gray-700"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-xs font-bold text-green-400 bg-green-600/20 px-2 py-1 rounded">
                    {s.nomor}
                  </span>
                  <button className="w-8 h-8 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-green-600 flex items-center justify-center transition-colors dark:bg-gray-200 dark:bg-gray-700 dark:hover:bg-green-600">
                    <Heart className="w-5 h-5 text-gray-600 dark:text-gray-400 hover:text-green-400" />
                  </button>
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{s.nama_latin}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{s.arti ?? "-"}</p>
                <p className="text-xl font-medium arabic-font text-right">{s.nama_arab}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                  <span>{s.jenis_wahyu}</span>
                  <span>{s.jumlah_ayat} Ayat</span>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-green-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">Buka Surah</span>
                </div>
              </Link>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              Tidak ada surah yang ditemukan
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
