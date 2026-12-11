"use client"

import { useEffect, useRef, useState } from "react"
import { useStore } from "@/store/use-audio-store"
import { Play, Pause, SkipForward, SkipBack, X, Heart } from "lucide-react"

export default function FloatingAudioPlayer() {
  const { isPlaying, currentSurah, currentAyah, play, pause, currentAudioUrl, next, audioMode } = useStore()
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [surahName, setSurahName] = useState<string | null>(null)
  const [showPlayer, setShowPlayer] = useState(true)

  useEffect(() => {
    if (currentAudioUrl && isPlaying) {
      const audio = new Audio(currentAudioUrl)
      if (audioMode === "surah") {
        audio.onended = () => {
          next()
        }
        audio.onerror = () => {
          pause()
        }
      } else {
        audio.onended = () => {
          next()
        }
      }
      audio.play()
      audioRef.current = audio
    }
    return () => {
      audioRef.current?.pause()
      audioRef.current = null
    }
  }, [currentAudioUrl, isPlaying, next, audioMode, play, pause])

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
              {surahName} • Ayat {currentAyah}
            </p>
            <p className="text-xs text-gray-400 truncate">Misyari Rasyid</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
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
          <button
            onClick={() => next()}
            className="p-2 rounded-lg hover:bg-gray-700 dark:hover:bg-gray-700/50 transition-colors text-gray-400"
            aria-label="Next"
          >
            <SkipForward className="w-5 h-5" />
          </button>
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
