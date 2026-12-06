"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { useStore } from "@/store/use-audio-store"
import { Play, Pause, SkipForward, SkipBack, Eye, EyeOff, Plus, Minus } from "lucide-react"

interface Ayah {
  nomor: string
  arab: string
  latin: string
  terjemahan: string
  audio: any
}

interface Surah {
  nomor: number
  nama_latin: string
  nama_arab: string
  jumlah_ayat: number
  jenis_wahyu: string
  arti: string
  audio_full: any
  ayat: Ayah[]
}

const QARI_MISYARI = "05" // index untuk Misyari Rasyid di audio_full equran.id

export default function SurahDetail() {
  const router = useRouter()
  const pathname = usePathname()
  const { setLastRead, play, pause, isPlaying, currentSurah, currentAyah } = useStore()

  const id = pathname.split("/").pop() || "1"

  const [surah, setSurah] = useState<Surah | null>(null)
  const [loading, setLoading] = useState(true)
  const [fontSize, setFontSize] = useState(1) // 1 = normal
  const [showLatin, setShowLatin] = useState(true)
  const [showTerjemahan, setShowTerjemahan] = useState(true)
  const [focusMode, setFocusMode] = useState(false)
  const [ayatPlaying, setAyatPlaying] = useState<string | null>(null)

  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001"
    fetch(`${API_URL}/api/surahs/${id}`)
      .then((res) => res.json())
      .then((data: Surah) => {
        setSurah(data)
        setLoading(false)
      })
      .catch(() => {
        setLoading(false)
      })
  }, [id])

  useEffect(() => {
    if (surah) {
      setLastRead(surah.nomor, parseInt(surah.ayat[0]?.nomor.split(":").pop() || "1"))
    }
  }, [surah, setLastRead])

  const handlePlaySurah = () => {
    if (!surah) return
    const audioUrls = surah.audio_full
    const url = audioUrls?.[QARI_MISYARI] || `https://cdn.equran.id/audio-full/Misyari-Rasyid-Al-Afasi/${String(surah.nomor).padStart(3, "0")}.mp3`
    play(surah.nomor, 1, url)
  }

  const handlePlayAyah = (nomor: string, audio: any) => {
    setAyatPlaying(nomor)
    const url = audio?.[QARI_MISYARI] || audio?.[`05`] || ""
    if (url) {
      play(parseInt(id), parseInt(nomor.split(":").pop() || "1"), url)
    }
  }

  if (loading || !surah) {
    return (
      <main className="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-white flex items-center justify-center">
        <p>Memuat surah...</p>
      </main>
    )
  }

  const firstAyah = surah.ayat[0]
  const isPlayingThis = isPlaying && currentSurah === surah.nomor

  return (
    <main className="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
      {/* Top Control Bar */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 sticky top-0 z-20 dark:bg-gray-900 dark:border-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Link href="/" className="p-2 rounded-lg hover:bg-gray-700 dark:hover:bg-gray-700/50">
              <svg className="w-5 h-5 text-gray-900 dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <button
              onClick={handlePlaySurah}
              className={`px-4 py-2 rounded-lg font-medium text-gray-900 dark:text-white shadow-md transition-transform active:scale-95 flex items-center gap-2 ${
                isPlayingThis ? "bg-green-600" : "bg-green-600 hover:bg-green-500"
              }`}
            >
              {isPlayingThis ? (
                <>
                  <Pause className="w-4 h-4" /> Berhenti
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" /> Putar Murottal Surah
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <Minus onClick={() => setFontSize((p) => Math.max(0, p - 1))} className="w-4 h-4 cursor-pointer hover:text-gray-900 dark:text-white" />
              <span>A</span>
              <Plus onClick={() => setFontSize((p) => Math.min(3, p + 1))} className="w-4 h-4 cursor-pointer hover:text-gray-900 dark:text-white" />
            </div>

            <button
              onClick={() => setShowLatin((p) => !p)}
              className={`px-3 py-1 rounded text-sm ${showLatin ? "bg-green-600 text-gray-900 dark:text-white" : "bg-gray-700 text-gray-300 hover:bg-gray-600"}`}
            >
              Latin: {showLatin ? "Aktif" : "Nonaktif"}
            </button>

            <button
              onClick={() => setShowTerjemahan((p) => !p)}
              className={`px-3 py-1 rounded text-sm ${showTerjemahan ? "bg-green-600 text-gray-900 dark:text-white" : "bg-gray-700 text-gray-300 hover:bg-gray-600"}`}
            >
              Terjemah: {showTerjemahan ? "Aktif" : "Nonaktif"}
            </button>

            <button
              onClick={() => setFocusMode((p) => !p)}
              className={`px-3 py-1 rounded text-sm ${focusMode ? "bg-green-600 text-gray-900 dark:text-white" : "bg-gray-700 text-gray-300 hover:bg-gray-600"}`}
            >
              <Eye className="w-4 h-4 mr-1" />{focusMode ? "Fokus: On" : "Fokus: Off"}
            </button>
          </div>
        </div>
      </header>

      {/* Surah Info Card */}
      <section className="max-w-7xl mx-auto px-6 py-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 mb-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="text-xs font-bold text-green-400 uppercase tracking-wider">
                {surah.jenis_wahyu} • {surah.jumlah_ayat} Ayat
              </span>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{surah.nama_latin}</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{surah.arti}</p>
            </div>
            <div className="text-right">
              <p className="text-5xl font-bold arabic-font leading-tight">{surah.nama_arab}</p>
            </div>
          </div>
        </div>

        {/* Ayat Cards */}
        <div
          className={`grid grid-cols-1 gap-6 ${focusMode ? "max-w-xl mx-auto" : ""}`}
        >
          {surah.ayat.map((ayat) => (
            <div
              key={ayat.nomor}
              className={`bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-green-500/50 transition-colors dark:border-gray-700`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white">{ayat.nomor}</h3>
                  <p className="text-xs text-gray-500">Ayat {ayat.nomor.split(":").pop()}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handlePlayAyah(ayat.nomor, ayat.audio)}
                    className={`p-2 rounded-lg flex items-center justify-center transition-colors ${
                      ayatPlaying === ayat.nomor && isPlayingThis
                        ? "bg-green-600"
                        : "bg-gray-700 hover:bg-green-600/50"
                    } dark:bg-gray-700 dark:hover:bg-green-600/50`}
                  >
                    {ayatPlaying === ayat.nomor && isPlayingThis ? (
                      <Pause className="w-4 h-4 text-gray-900 dark:text-white" />
                    ) : (
                      <Play className="w-4 h-4 text-green-400" />
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {/* Teks Arab */}
                <div className="text-right">
                  <p className={`text-4xl font-medium arabic-font leading-relaxed ${fontSize === 0 ? "text-3xl" : fontSize === 2 ? "text-5xl" : fontSize === 3 ? "text-6xl" : "text-4xl"}`}>
                    {ayat.arab}
                  </p>
                </div>

                {/* Teks Latin */}
                {showLatin && (
                  <div className="mt-3">
                    <p className="italic text-lg text-gray-600 dark:text-gray-400">{ayat.latin}</p>
                  </div>
                )}

                {/* Teks Terjemahan */}
                {showTerjemahan && (
                  <div>
                    <p className="text-base text-gray-900 dark:text-white">{ayat.terjemahan}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
