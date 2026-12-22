"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import { useStore } from "@/store/use-audio-store"
import { surahAudioUrl } from "@/lib/mp3quran"
import { Play, Pause, SkipForward, X } from "lucide-react"

export default function FloatingAudioPlayer() {
  const { isPlaying, currentSurah, currentAyah, play, pause, currentAudioUrl, next, audioMode, setAutoplaySurah, selectedQari } =
    useStore()
  const router = useRouter()
  const pathname = usePathname()
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [surahName, setSurahName] = useState<string | null>(null)
  const [showPlayer, setShowPlayer] = useState(true)
  const [buffering, setBuffering] = useState(false)
  const [audioError, setAudioError] = useState(false)

  useEffect(() => {
    if (currentAudioUrl && isPlaying) {
      const audio = new Audio(currentAudioUrl)
      setAudioError(false)
      setBuffering(true)
      audio.onwaiting = () => setBuffering(true)
      audio.oncanplay = () => setBuffering(false)
      audio.onplaying = () => setBuffering(false)
      audio.onended = () => {
        if (audioMode === "full") {
          // Murottal satu surah selesai → lanjut ke surah berikutnya
          if (!currentSurah || currentSurah >= 114 || !selectedQari) {
            pause()
            return
          }
          if (pathname.startsWith("/murottal")) {
            // Tetap di halaman Muratal: ganti surah dan putar in-place
            play(currentSurah + 1, 1, surahAudioUrl(selectedQari.server, currentSurah + 1), "full")
          } else {
            setAutoplaySurah(currentSurah + 1)
            router.push(`/surah/${currentSurah + 1}`)
          }
        } else {
          next()
        }
      }
      audio.onerror = () => {
        setBuffering(false)
        setAudioError(true)
        pause()
      }
      audio.play().catch(() => setBuffering(false))
      audioRef.current = audio
    }
    return () => {
      audioRef.current?.pause()
      audioRef.current = null
    }
  }, [currentAudioUrl, isPlaying, next, audioMode, setAutoplaySurah, router, pathname, pause, play, selectedQari])

  // Tampilkan kembali player saat audio baru dimainkan
  useEffect(() => {
    if (currentAudioUrl && isPlaying) {
      setShowPlayer(true)
    }
  }, [currentAudioUrl, isPlaying])

  useEffect(() => {
    setSurahName(currentSurah ? `Surah ${currentSurah}` : null)
  }, [currentSurah])

  if (!currentSurah || !showPlayer) return null

  return (
    <div
      className={`fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl bg-gray-800 border-t border-gray-700 p-4 rounded-t-2xl shadow-2xl z-50 dark:bg-gray-900 dark:border-gray-800 transition-all duration-300`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-green-600 flex items-center justify-center text-white font-bold dark:bg-green-600">
            Q
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">
              {surahName} • {audioMode === "full" ? "Murottal" : `Ayat ${currentAyah}`}
            </p>
            <p className="text-xs text-gray-400 truncate">
              {audioMode === "full" ? (selectedQari?.name ?? "Qari") : "Misyari Rasyid"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {audioError && (
            <div className="flex items-center gap-2 text-xs text-red-400">
              <span>Gagal memuat audio.</span>
              <button
                onClick={() => {
                  setAudioError(false)
                  if (currentSurah && currentAudioUrl) play(currentSurah, currentAyah ?? 1, currentAudioUrl, audioMode)
                }}
                className="px-2 py-1 rounded-lg bg-gray-700 hover:bg-gray-600 text-white transition-colors"
              >
                Coba lagi
              </button>
            </div>
          )}
          {buffering && isPlaying && (
            <span
              className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"
              aria-label="Memuat audio"
            />
          )}
          <button
            onClick={() => {
              if (isPlaying) {
                audioRef.current?.pause()
                pause()
              } else if (currentAudioUrl && currentSurah) {
                play(currentSurah, currentAyah ?? 1, currentAudioUrl, audioMode)
              }
            }}
            className="p-2 rounded-lg hover:bg-gray-700 dark:hover:bg-gray-700/50 transition-colors"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 text-white" />
            ) : (
              <Play className="w-5 h-5 text-green-400" />
            )}
          </button>
          {audioMode !== "full" && (
            <button
              onClick={() => next()}
              className="p-2 rounded-lg hover:bg-gray-700 dark:hover:bg-gray-700/50 transition-colors text-gray-400"
              aria-label="Next"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          )}
          <button
            onClick={() => {
              audioRef.current?.pause()
              pause()
              setShowPlayer(false)
            }}
            className="p-2 rounded-lg hover:bg-gray-700 dark:hover:bg-gray-700/50 transition-colors text-gray-400"
            aria-label="Tutup pemutar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
