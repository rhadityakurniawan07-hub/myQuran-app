"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useStore } from "@/store/use-audio-store"
import QariPicker from "@/components/audio/qari-picker"
import { surahAudioUrl } from "@/lib/mp3quran"
import { ChevronLeft, Play, Pause } from "lucide-react"

export default function MurottalPage() {
  const [surahs, setSurahs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { play, pause, isPlaying, currentSurah, selectedQari, audioMode } = useStore()

  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    if (!API_URL) {
      setError("NEXT_PUBLIC_API_URL belum dikonfigurasi.")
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
        setError(`Gagal memuat daftar surah. (${err.message})`)
        setLoading(false)
      })
  }, [])

  // Ganti syekh saat murottal sedang diputar → hentikan lalu muat ulang surah aktif dengan syekh baru
  useEffect(() => {
    if (!selectedQari || !isPlaying || audioMode !== "full" || !currentSurah) return
    play(currentSurah, 1, surahAudioUrl(selectedQari.server, currentSurah), "full")
  }, [selectedQari, isPlaying, audioMode, currentSurah, play])

  const handlePlay = (nomor: number) => {
    if (isPlaying && currentSurah === nomor) {
      pause()
      return
    }
    if (!selectedQari) return
    play(nomor, 1, surahAudioUrl(selectedQari.server, nomor), "full")
  }

  return (
    <main className="min-h-screen bg-[#f7f6f1] text-[#1e2a22] dark:bg-slate-950 dark:text-slate-100">
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="p-2.5 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
              aria-label="Kembali ke menu utama"
            >
              <ChevronLeft className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold">Muratal</h1>
              <p className="text-sm text-[#667068] dark:text-slate-400">Murottal 30 Juz per surah dari Mp3Quran</p>
            </div>
          </div>
          <QariPicker />
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 text-red-700 dark:text-red-300 text-sm mb-6">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center gap-4 py-24">
            <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
            <p>Memuat daftar surah...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {surahs.map((s) => {
              const active = isPlaying && currentSurah === s.nomor
              return (
                <button
                  key={s.nomor}
                  onClick={() => handlePlay(s.nomor)}
                  className={`flex items-center justify-between gap-3 p-4 rounded-2xl border text-left transition-all active:scale-[0.99] ${
                    active
                      ? "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-300 dark:border-emerald-700/50"
                      : "bg-white dark:bg-slate-800 border-[#dfddd5] dark:border-slate-700 hover:shadow-md hover:-translate-y-0.5"
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span className="w-8 h-8 shrink-0 rounded-full bg-[#e4e2da] dark:bg-slate-700 flex items-center justify-center text-xs font-semibold">
                      {s.nomor}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold text-sm truncate">{s.nama_latin}</span>
                      <span className="block text-xs text-[#667068] dark:text-slate-400 truncate">
                        {s.arti ?? "-"} • {s.jumlah_ayat} Ayat
                      </span>
                    </span>
                  </span>
                  {active ? (
                    <Pause className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Play className="w-4 h-4 shrink-0 text-[#1b3d28] dark:text-emerald-400" />
                  )}
                </button>
              )
            })}
          </div>
        )}
      </section>
    </main>
  )
}
