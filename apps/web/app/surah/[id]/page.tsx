"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { useStore } from "@/store/use-audio-store"
import { Play, Pause, SkipForward, Eye, Plus, Minus, Bookmark } from "lucide-react"
import { shouldShowBasmalah } from "@/lib/basmalah"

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

const QARI_MISYARI = "05"

const ISLAMIC_PATTERN = `data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23047857' fill-opacity='0.035'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM40 30v-4h-4v4-5h4v4h-4v4h4v4h-4v4h-4v-4h4v-4h-4v-4h-4v-4h4V30zm0-14h-4v4h-4v4h4v4h4v4h-4v4h-4v-4h4v-4h-4v-4h-4v-4h4V16zM20 30v-4h-4v4-5h4v4h-4v4h4v4h-4v4h-4v-4h4v-4h-4v-4h-4v-4h4V30zm0-14h-4v4h-4v4h4v4h4v4h-4v4h-4v-4h4v-4h-4v-4h-4v-4h4V16zM12 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM4 22v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM44 18v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM2 38v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM58 22v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM30 6v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM6 14v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM54 10v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E`

export default function SurahDetail() {
  const router = useRouter()
  const pathname = usePathname()
  const { setLastRead, play, pause, isPlaying, currentSurah, currentAyah, currentAudioUrl, audioMode, surahPlaying, bookmarks, toggleBookmark } = useStore()

  const id = pathname.split("/").pop() || "1"

  const [surah, setSurah] = useState<Surah | null>(null)
  const [loading, setLoading] = useState(true)
  const [fontSize, setFontSize] = useState(1)
  const [showLatin, setShowLatin] = useState(true)
  const [showTerjemahan, setShowTerjemahan] = useState(true)
  const [focusMode, setFocusMode] = useState(false)
  const [ayatPlaying, setAyatPlaying] = useState<string | null>(null)
  const [highlightedAyah, setHighlightedAyah] = useState<number | null>(null)

  const ayahRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const isManuallyScrolling = useRef<boolean>(false)
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    if (!API_URL) {
      setLoading(false)
      return
    }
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

  // Deep link dari dashboard: /surah/{id}#ayat-{n}
  useEffect(() => {
    if (!surah) return
    const timers: ReturnType<typeof setTimeout>[] = []
    const focusFromHash = () => {
      const hash = window.location.hash
      if (!hash.startsWith("#ayat-")) return
      const ayahNumber = parseInt(hash.replace("#ayat-", ""))
      if (isNaN(ayahNumber)) return
      setHighlightedAyah(ayahNumber)
      timers.push(
        setTimeout(() => {
          document.getElementById(`ayat-${ayahNumber}`)?.scrollIntoView({ behavior: "smooth", block: "center" })
        }, 300),
      )
      timers.push(setTimeout(() => setHighlightedAyah(null), 3000))
    }
    focusFromHash()
    window.addEventListener("hashchange", focusFromHash)
    return () => {
      window.removeEventListener("hashchange", focusFromHash)
      timers.forEach(clearTimeout)
    }
  }, [surah])

  useEffect(() => {
    if (!surah || !currentSurah || currentSurah !== surah.nomor) return
    if (!isPlaying || !currentAyah) return

    const ayat = surah.ayat.find((a) => a.nomor.split(":").pop() === String(currentAyah))
    if (!ayat) {
      pause()
      return
    }

    setAyatPlaying(ayat.nomor)

    if (!isManuallyScrolling.current) {
      const el = document.getElementById(`ayat-${currentAyah}`)
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" })
    }

    const url = ayat.audio?.[QARI_MISYARI] || ayat.audio?.["05"] || ""
    if (url && url !== currentAudioUrl) {
      play(surah.nomor, currentAyah, url, audioMode)
    }
  }, [currentAyah, currentSurah, isPlaying, currentAudioUrl, audioMode, surah, play, pause])

  useEffect(() => {
    const handleScroll = () => {
      isManuallyScrolling.current = true
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current)
      scrollTimeout.current = setTimeout(() => {
        isManuallyScrolling.current = false
      }, 1000)
    }
    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current)
    }
  }, [])

  const handlePlaySurah = () => {
    if (!surah) return
    const firstAyah = surah.ayat[0]
    if (!firstAyah) return
    const url = firstAyah.audio?.[QARI_MISYARI] || firstAyah.audio?.["05"] || ""
    if (!url) return
    play(surah.nomor, 1, url, "surah")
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
      <main className="min-h-screen bg-[#fcfbf7] text-gray-900 dark:bg-slate-950 dark:text-slate-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-900 dark:text-slate-100">Memuat surah...</p>
        </div>
      </main>
    )
  }

  const firstAyah = surah.ayat[0]
  const isPlayingThis = isPlaying && currentSurah === surah.nomor

  const isActiveAyat = (nomor: string) => ayatPlaying === nomor && audioMode === "surah" && surahPlaying

  const isBookmarked = (nomor: string) => {
    const ayahNumber = parseInt(nomor.split(":").pop() || "1")
    return bookmarks.some((b) => b.surahNumber === surah.nomor && b.ayahNumber === ayahNumber)
  }

  const handleToggleBookmark = (nomor: string, arabicText: string) => {
    toggleBookmark({
      surahNumber: surah.nomor,
      surahName: surah.nama_latin,
      ayahNumber: parseInt(nomor.split(":").pop() || "1"),
      arabicText,
    })
  }

  const arabFont = "'Amiri', 'Scheherazade New', serif"

  return (
    <>
      <style>
        {`
          .active-ayat {
            background-color: #fef3c7 !important;
            border-color: #fbbf24 !important;
            box-shadow: 0 0 0 2px rgba(251, 191, 36, 0.35);
          }
          .highlight-ayat {
            border-color: #f59e0b !important;
            box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.45);
            animation: highlight-pulse 1.5s ease-in-out;
          }
          @keyframes highlight-pulse {
            0%, 100% { box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.45); }
            50% { box-shadow: 0 0 0 8px rgba(245, 158, 11, 0.15); }
          }
        `}
      </style>
      <main className="min-h-screen bg-[#fcfbf7] text-gray-900 dark:bg-slate-950 dark:text-slate-100">
        <div
          className="fixed inset-0 -z-10 opacity-5 dark:opacity-2 pointer-events-none"
          style={{ backgroundImage: `url("${ISLAMIC_PATTERN}")` }}
        ></div>

        <header className="bg-white/80 dark:bg-slate-900/80 border-b border-amber-100 dark:border-amber-900/20 backdrop-blur-sm px-6 py-4 sticky top-0 z-20">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Link href="/quran" className="p-2.5 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors">
                <svg className="w-5 h-5 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Link>
              <button
                onClick={handlePlaySurah}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-white shadow-md transition-all active:scale-95 ${
                  isPlayingThis
                    ? "bg-gradient-to-r from-emerald-600 to-emerald-800 hover:from-emerald-500 hover:to-emerald-700"
                    : "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500"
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
              <div className="flex items-center gap-1 px-2 py-1 rounded-full border border-emerald-100 dark:border-emerald-900/20 bg-white dark:bg-slate-800 text-sm font-medium text-emerald-700 dark:text-emerald-300">
                <Minus onClick={() => setFontSize((p) => Math.max(0, p - 1))} className="w-3.5 h-3.5 cursor-pointer hover:text-emerald-600 dark:hover:text-emerald-400" />
                <span>A</span>
                <Plus onClick={() => setFontSize((p) => Math.min(3, p + 1))} className="w-3.5 h-3.5 cursor-pointer hover:text-emerald-600 dark:hover:text-emerald-400" />
              </div>

              <button
                onClick={() => setShowLatin((p) => !p)}
                className={`px-3 py-1.5 rounded-full font-medium text-sm transition-all ${
                  showLatin
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "bg-white dark:bg-slate-800 border border-emerald-100 dark:border-emerald-900/20 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
                }`}
              >
                Latin: {showLatin ? "Aktif" : "Nonaktif"}
              </button>

              <button
                onClick={() => setShowTerjemahan((p) => !p)}
                className={`px-3 py-1.5 rounded-full font-medium text-sm transition-all ${
                  showTerjemahan
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "bg-white dark:bg-slate-800 border border-emerald-100 dark:border-emerald-900/20 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
                }`}
              >
                Terjemah: {showTerjemahan ? "Aktif" : "Nonaktif"}
              </button>

              <button
                onClick={() => setFocusMode((p) => !p)}
                className={`px-3 py-1.5 rounded-full font-medium text-sm flex items-center gap-1.5 transition-all ${
                  focusMode
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "bg-white dark:bg-slate-800 border border-emerald-100 dark:border-emerald-900/20 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
                }`}
              >
                <Eye className="w-3.5 h-3.5" />{focusMode ? "Fokus: On" : "Fokus: Off"}
              </button>
            </div>
          </div>
        </header>

        <section className="max-w-7xl mx-auto px-6 py-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-amber-100 dark:border-amber-900/20 shadow-sm mb-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                  {surah.jenis_wahyu} • {surah.jumlah_ayat} Ayat
                </span>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mt-1">{surah.nama_latin}</h1>
                <p className="text-sm text-gray-600 dark:text-slate-400 mt-1">{surah.arti}</p>
              </div>
              <div className="text-right">
                <p className="text-6xl font-bold leading-tight text-amber-700 dark:text-amber-400" style={{ fontFamily: arabFont }}>
                  {surah.nama_arab}
                </p>
              </div>
            </div>
          </div>

          {shouldShowBasmalah(surah.nomor) && (
            <p
              dir="rtl"
              className="text-center text-4xl mb-8 mt-6 text-emerald-800 dark:text-emerald-300"
              style={{ fontFamily: arabFont }}
            >
              بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
            </p>
          )}

          <div className={`grid grid-cols-1 gap-5 ${focusMode ? "max-w-xl mx-auto" : ""}`}>
            {surah.ayat.map((ayat) => (
              <div
                key={ayat.nomor}
                id={`ayat-${ayat.nomor.split(":").pop()}`}
                ref={(el) => {
                  ayahRefs.current[ayat.nomor] = el
                }}
                className={`bg-white dark:bg-slate-800 p-5 rounded-2xl border border-amber-50 dark:border-amber-900/10 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] transition-all duration-200 hover:bg-amber-50 dark:hover:bg-emerald-900/5 hover:border-amber-200 dark:hover:border-emerald-800/30 ${isActiveAyat(ayat.nomor) ? "active-ayat" : ""} ${highlightedAyah === parseInt(ayat.nomor.split(":").pop() || "1") ? "highlight-ayat" : ""}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="w-6 h-6 rounded-full border border-amber-300 dark:border-amber-500 flex items-center justify-center text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20">
                        {ayat.nomor.split(":").pop()}
                      </span>
                      <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-tighter">Ayat {ayat.nomor.split(":").pop()}</p>
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => handlePlayAyah(ayat.nomor, ayat.audio)}
                      className="w-8 h-8 rounded-full flex items-center justify-center transition-all bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white hover:shadow-md active:scale-95"
                    >
                      {isActiveAyat(ayat.nomor) ? (
                        <Pause className="w-3.5 h-3.5" />
                      ) : (
                        <Play className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      onClick={() => handleToggleBookmark(ayat.nomor, ayat.arab)}
                      aria-label={isBookmarked(ayat.nomor) ? "Hapus penanda ayat" : "Tandai ayat"}
                      title={isBookmarked(ayat.nomor) ? "Hapus penanda" : "Tandai ayat"}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-95 ${
                        isBookmarked(ayat.nomor)
                          ? "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400 hover:bg-amber-500 hover:text-white hover:shadow-md"
                          : "bg-white dark:bg-slate-700 text-slate-400 border border-amber-100 dark:border-amber-900/20 hover:bg-amber-500 hover:text-white hover:shadow-md"
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" fill={isBookmarked(ayat.nomor) ? "currentColor" : "none"} />
                    </button>
                  </div>
                </div>

                <div className="mt-3 space-y-3">
                  <div className="text-right">
                    <p
                      className={`text-4xl font-medium leading-[2.5] ${fontSize === 0 ? "text-3xl" : fontSize === 2 ? "text-5xl" : fontSize === 3 ? "text-6xl" : "text-4xl"}`}
                      style={{ fontFamily: arabFont }}
                    >
                      {ayat.arab}
                    </p>
                  </div>

                  {showLatin && (
                    <div className="mt-2">
                      <p className="italic text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{ayat.latin}</p>
                    </div>
                  )}

                  {showTerjemahan && (
                    <div>
                      <p className="text-base text-gray-800 dark:text-slate-200 leading-relaxed">{ayat.terjemahan}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  )
}
