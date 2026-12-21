"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useStore } from "@/store/use-audio-store"
import QariPicker from "@/components/audio/qari-picker"
import { surahAudioUrl } from "@/lib/mp3quran"
import { Play, Pause, Eye, Plus, Minus, Bookmark, ArrowLeft, ArrowRight } from "lucide-react"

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

const toArabicNumber = (n: number) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩".charAt(parseInt(d)))

export default function SurahDetail() {
  const pathname = usePathname()
  const router = useRouter()
  const { setLastRead, play, pause, isPlaying, currentSurah, currentAyah, currentAudioUrl, audioMode, surahPlaying, bookmarks, toggleBookmark, autoplaySurah, setAutoplaySurah, selectedQari } = useStore()

  const id = pathname.split("/").pop() || "1"

  const [surah, setSurah] = useState<Surah | null>(null)
  const [surahList, setSurahList] = useState<any[]>([])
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
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    if (!API_URL) return
    fetch(`${API_URL}/api/surahs`)
      .then((res) => res.json())
      .then((data: any[]) => setSurahList(data))
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (surah) {
      setLastRead(surah.nomor, parseInt(surah.ayat[0]?.nomor.split(":").pop() || "1"))
    }
  }, [surah, setLastRead])

  // Auto-next murottal: putar surah tujuan setelah navigasi
  useEffect(() => {
    if (!surah || autoplaySurah !== surah.nomor) return
    setAutoplaySurah(null)
    if (audioMode === "full" && selectedQari) {
      play(surah.nomor, 1, surahAudioUrl(selectedQari.server, surah.nomor), "full")
      return
    }
    const first = surah.ayat[0]
    const url = first?.audio?.[QARI_MISYARI] || first?.audio?.["05"] || ""
    if (url) play(surah.nomor, 1, url, "surah")
  }, [surah, autoplaySurah, setAutoplaySurah, play, audioMode, selectedQari])

  // Ganti qari saat murottal penuh sedang diputar → hentikan lalu muat ulang dengan qari baru
  useEffect(() => {
    if (!surah || !selectedQari || audioMode !== "full" || !isPlaying || currentSurah !== surah.nomor) return
    play(surah.nomor, 1, surahAudioUrl(selectedQari.server, surah.nomor), "full")
  }, [selectedQari, surah, audioMode, isPlaying, currentSurah, play])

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
    // Mode murottal penuh (Mp3Quran): satu file audio per surah, tanpa sinkronisasi per-ayat
    if (audioMode === "full") return

    const ayat = surah.ayat.find((a) => a.nomor.split(":").pop() === String(currentAyah))
    if (!ayat) {
      // Murottal satu surah selesai secara alami → lanjut ke surah berikutnya
      if (audioMode === "surah" && surah.nomor < 114) {
        pause()
        setAutoplaySurah(surah.nomor + 1)
        router.push(`/surah/${surah.nomor + 1}`)
      } else {
        pause()
      }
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
  }, [currentAyah, currentSurah, isPlaying, currentAudioUrl, audioMode, surah, play, pause, router, setAutoplaySurah])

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
    if (!surah || !selectedQari) return
    play(surah.nomor, 1, surahAudioUrl(selectedQari.server, surah.nomor), "full")
  }

  const handlePlayAyah = (nomor: string, audio: any) => {
    setAyatPlaying(nomor)
    const url = audio?.[QARI_MISYARI] || audio?.[`05`] || ""
    if (url) {
      play(parseInt(id), parseInt(nomor.split(":").pop() || "1"), url)
    }
  }

  const goToSurah = (nomor: number) => {
    pause()
    setAutoplaySurah(null)
    router.push(`/surah/${nomor}`)
    window.scrollTo({ top: 0 })
  }

  const getSurahName = (nomor: number) => surahList.find((s) => s.nomor === nomor)?.nama_latin ?? ""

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
            border-color: #10b981 !important;
            box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.3);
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
                onClick={() => (isPlayingThis ? pause() : handlePlaySurah())}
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
              <QariPicker />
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
          <div className="relative overflow-hidden rounded-[24px] bg-[#1b3b2b] text-white shadow-lg mb-8 p-6 sm:p-8">
            <svg
              className="absolute -top-8 -right-8 w-52 h-52 text-white/10 pointer-events-none"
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
              <circle cx="100" cy="100" r="32" />
            </svg>

            <div className="relative flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-emerald-100/60">
                  {surah.nomor === 1 ? "Surah Pembuka" : `Surah Ke-${surah.nomor}`}
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl font-bold mt-1.5 text-white">{surah.nama_latin}</h1>
                <p className="text-sm text-emerald-100/70 mt-2.5">
                  {surah.arti} • {surah.jenis_wahyu} • {surah.jumlah_ayat} Ayat
                </p>
              </div>
              <p dir="rtl" className="shrink-0 text-5xl sm:text-6xl leading-none text-white" style={{ fontFamily: arabFont }}>
                {surah.nama_arab}
              </p>
            </div>

            {surah.nomor !== 9 && (
              <div className="relative border-t border-white/15 mt-6 pt-6">
                <p dir="rtl" className="text-center text-3xl sm:text-4xl leading-relaxed text-white" style={{ fontFamily: arabFont }}>
                  بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
                </p>
                <p className="text-center text-xs sm:text-sm text-emerald-100/70 mt-2 max-w-md mx-auto leading-relaxed">
                  Dengan nama Allah Yang Maha Pengasih, Maha Penyayang.
                </p>
              </div>
            )}
          </div>


          <div className={`grid grid-cols-1 gap-5 ${focusMode ? "max-w-xl mx-auto" : ""}`}>
            {surah.ayat.map((ayat) => {
              const ayahNo = parseInt(ayat.nomor.split(":").pop() || "1")
              return (
                <div
                  key={ayat.nomor}
                  id={`ayat-${ayahNo}`}
                  ref={(el) => {
                    ayahRefs.current[ayat.nomor] = el
                  }}
                  className={`bg-[#faf9f4] dark:bg-slate-800 p-5 sm:p-6 rounded-[20px] border border-[#d8dfd9] dark:border-slate-700 shadow-sm transition-all duration-200 ${isActiveAyat(ayat.nomor) ? "active-ayat" : ""} ${highlightedAyah === ayahNo ? "highlight-ayat" : ""}`}
                >
                  <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 flex-wrap">
                      <span className="w-7 h-7 rounded-full bg-[#e8e6df] dark:bg-slate-700 flex items-center justify-center text-xs font-semibold text-gray-700 dark:text-slate-200">
                        {ayahNo}
                      </span>
                      <p className="text-sm font-medium text-gray-800 dark:text-slate-200">Ayat {ayahNo}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handlePlayAyah(ayat.nomor, ayat.audio)}
                        aria-label={isActiveAyat(ayat.nomor) ? "Jeda audio ayat" : "Putar audio ayat"}
                        className="w-8 h-8 rounded-full flex items-center justify-center border border-[#d8dfd9] dark:border-slate-600 text-gray-800 dark:text-slate-200 transition-all hover:bg-emerald-600 hover:text-white hover:border-emerald-600 active:scale-95"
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
                        className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all active:scale-95 ${
                          isBookmarked(ayat.nomor)
                            ? "border-amber-400 bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"
                            : "border-[#d8dfd9] dark:border-slate-600 text-gray-800 dark:text-slate-200 hover:bg-amber-500 hover:text-white hover:border-amber-500"
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5" fill={isBookmarked(ayat.nomor) ? "currentColor" : "none"} />
                      </button>
                    </div>
                  </div>

                  <p
                    dir="rtl"
                    className={`text-right font-medium leading-[2.5] text-[#1a1a1a] dark:text-slate-100 ${fontSize === 0 ? "text-3xl" : fontSize === 2 ? "text-5xl" : fontSize === 3 ? "text-6xl" : "text-4xl"}`}
                    style={{ fontFamily: arabFont }}
                  >
                    {ayat.arab}{" "}
                    <span className="text-emerald-800 dark:text-emerald-400">﴿{toArabicNumber(ayahNo)}﴾</span>
                  </p>

                  {showLatin && (
                    <p className="mt-3 text-left italic text-sm text-[#8a6d3b] dark:text-amber-300/80 leading-relaxed">
                      {ayat.latin}
                    </p>
                  )}

                  {showTerjemahan && (
                    <p className="mt-2 text-left text-base text-[#333333] dark:text-slate-300 leading-relaxed">
                      {ayat.terjemahan}
                    </p>
                  )}
                </div>
              )
            })}
          </div>

          <nav className="mt-10 mb-4 flex flex-col sm:flex-row justify-between gap-4">
            {surah.nomor > 1 && (
              <button
                onClick={() => goToSurah(surah.nomor - 1)}
                className="flex items-center gap-3 p-4 rounded-2xl bg-[#faf9f4] dark:bg-slate-800 border border-[#d8dfd9] dark:border-slate-700 hover:shadow-md hover:-translate-y-0.5 transition-all active:scale-[0.99] text-left sm:mr-auto"
              >
                <ArrowLeft className="w-5 h-5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                <span className="min-w-0">
                  <span className="block text-[10px] uppercase tracking-widest text-[#667068] dark:text-slate-400">Kembali</span>
                  <span className="block text-sm font-semibold text-[#1e2a22] dark:text-slate-100 truncate">
                    Surah {surah.nomor - 1}
                    {getSurahName(surah.nomor - 1) && ` • ${getSurahName(surah.nomor - 1)}`}
                  </span>
                </span>
              </button>
            )}
            {surah.nomor < 114 && (
              <button
                onClick={() => goToSurah(surah.nomor + 1)}
                className="flex flex-row-reverse items-center gap-3 p-4 rounded-2xl bg-[#faf9f4] dark:bg-slate-800 border border-[#d8dfd9] dark:border-slate-700 hover:shadow-md hover:-translate-y-0.5 transition-all active:scale-[0.99] text-right sm:ml-auto"
              >
                <ArrowRight className="w-5 h-5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                <span className="min-w-0">
                  <span className="block text-[10px] uppercase tracking-widest text-[#667068] dark:text-slate-400">Berikutnya</span>
                  <span className="block text-sm font-semibold text-[#1e2a22] dark:text-slate-100 truncate">
                    Surah {surah.nomor + 1}
                    {getSurahName(surah.nomor + 1) && ` • ${getSurahName(surah.nomor + 1)}`}
                  </span>
                </span>
              </button>
            )}
          </nav>
        </section>
      </main>
    </>
  )
}
