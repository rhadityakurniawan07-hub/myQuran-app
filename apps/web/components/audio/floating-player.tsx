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
    if (currentSurah) {
      const names: Record<number, string> = {
        1: "Al-Fatihah",
        2: "Al-Baqarah",
        3: "Ali 'Imran",
        4: "An-Nisa'",
        5: "Al-Ma'idah",
        6: "Al-An'am",
        7: "Al-A'raf",
        8: "Al-Anfal",
        9: "At-Tawbah",
        10: "Yunus",
        11: "Hud",
        12: "Yusuf",
        13: "Ar-Ra'd",
        14: "Ibrahim",
        15: "Al-Hijr",
        16: "An-Nahl",
        17: "Al-Isra'",
        18: "Al-Kahfi",
        19: "Maryam",
        20: "Thaha",
        21: "Al-Anbiya",
        22: "Al-Hajj",
        23: "Al-Mukminun",
        24: "An-Nur",
        25: "Al-Furqan",
        26: "Asy-Syura",
        27: "An-Naml",
        28: "Al-Qasas",
        29: "Al-Ankabut",
        30: "Ar-Rum",
        31: "Luqman",
        32: "As-Sajdah",
        33: "Al-Ahzab",
        34: "Saba'",
        35: "Fatir",
        36: "Yasin",
        37: "As-Saffat",
        38: "Shad",
        39: "Az-Zumar",
        40: "Ghafir",
        41: "Fussilat",
        42: "Asy-Syura",
        43: "Az-Zukhruf",
        44: "Ad-Dukhan",
        45: "Al-Jatsiyah",
        46: "Al-Ahqaf",
        47: "Muhammad",
        48: "Al-Fath",
        49: "Al-Hujurat",
        50: "Qaf",
        51: "Az-Zariyat",
        52: "At-Tur",
        53: "An-Najm",
        54: "Al-Qamar",
        55: "Ar-Rahman",
        56: "Al-Waqi'ah",
        57: "Al-Hadid",
        58: "Al-Mujadilah",
        59: "Al-Hashr",
        60: "Al-Mumtahanah",
        61: "As-Saff",
        62: "Al-Jumu'ah",
        63: "Al-Munafiqun",
        64: "At-Tagabun",
        65: "At-Talaq",
        66: "At-Tahrim",
        67: "Al-Mulk",
        68: "Al-Qalam",
        69: "Al-Haqqah",
        70: "Al-Ma'arij",
        71: "Nuh",
        72: "Al-Jinn",
        73: "Al-Muzzammil",
        74: "Al-Muddaththir",
        75: "Al-Qiyamah",
        76: "Al-Insan",
        77: "Al-Mursalat",
        78: "An-Naba'",
        79: "An-Nazi'at",
        80: "'Abasa",
        81: "At-Takwir",
        82: "Al-Infitar",
        83: "Al-Mutaffifin",
        84: "Al-Inshiqaq",
        85: "Al-Buruj",
        86: "At-Tariq",
        87: "Al-A'la",
        88: "Al-Gasyiyah",
        89: "Al-Fajr",
        90: "Al-Balad",
        91: "Asy-Syams",
        92: "Al-Lail",
        93: "Ad-Duha",
        94: "Al-Insyirah",
        95: "At-Tin",
        96: "Al-Alaq",
        97: "Al-Qadr",
        98: "Al-Baiyyinah",
        99: "Az-Zalzalah",
        100: "Al-Adiyat",
        101: "Al-Qari'ah",
        102: "At-Takathur",
        103: "Al-'Asr",
        104: "Al-Humazah",
        105: "Al-Fil",
        106: "Quraisy",
        107: "Al-Ma'un",
        108: "Al-Kautsar",
        109: "Al-Kafirun",
        110: "An-Nasr",
        111: "Al-Masad",
        112: "Al-Ikhlas",
        113: "Al-Falaq",
        114: "An-Nas",
      }
      setSurahName(names[currentSurah] || `Surah ${currentSurah}`)
    } else {
      setSurahName(null)
    }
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
