import { create } from "zustand"

export type AudioMode = "ayah" | "surah" | "full"

// State global audio player
export type AudioState = {
  isPlaying: boolean
  currentSurah: number | null
  currentAyah: number | null
  qori: string
  currentAudioUrl: string | null
  audioMode: AudioMode
  // Pelacak progres murottal surah (estimasi, tanpa data durasi per-ayat dari API)
  surahPlaying: boolean
  surahCurrentTime: number
  surahTotalDuration: number
  // Data timestamp per-ayat untuk sinkronisasi scroll: { ayat, startTime, endTime }
  ayahTimestamps: Record<number, { ayat: number; startTime: number; endTime: number }[]> | null
  play: (surahNumber: number, ayatNumber: number, audioUrl: string, mode?: AudioMode) => void
  pause: () => void
  next: () => void
  prev: () => void
  setSurahProgress: (currentTime: number, duration: number) => void
  setSurahPlaying: (playing: boolean) => void
  setAyahTimestamps: (surahNumber: number, timestamps: { ayat: number; startTime: number; endTime: number }[]) => void
  findAyahFromTime: (currentTime: number) => number | null
  // Surah yang harus diputar otomatis setelah navigasi (auto-next murottal)
  autoplaySurah: number | null
  setAutoplaySurah: (surah: number | null) => void
}

// State last read (dibaca dari localStorage + bisa sinkronisasi ke backend)
export type LastReadState = {
  lastSurah: number
  lastAyah: number
  setLastRead: (surah: number, ayat: number) => void
  clearLastRead: () => void
}

// State penanda ayat (disimpan di localStorage, unik per surah+ayat)
export type Bookmark = {
  surahNumber: number
  surahName: string
  ayahNumber: number
  arabicText: string
  timestamp: number
}

export type BookmarkState = {
  bookmarks: Bookmark[]
  toggleBookmark: (bookmark: Omit<Bookmark, "timestamp">) => void
  removeBookmark: (surahNumber: number, ayahNumber: number) => void
}

// State qari murottal Mp3Quran (disimpan di localStorage)
export type Qari = {
  id: number
  name: string
  moshafName: string
  server: string
}

export type QariState = {
  selectedQari: Qari | null
  setSelectedQari: (qari: Qari) => void
}

// Gabungan semua state
export type AppStore = AudioState & LastReadState & BookmarkState & QariState

const QARI_KEY = "mp3quran-qari"

const loadQari = (): Qari | null => {
  if (typeof window === "undefined") return null
  try {
    return JSON.parse(localStorage.getItem(QARI_KEY) || "null")
  } catch {
    return null
  }
}

const BOOKMARKS_KEY = "bookmarks"

const loadBookmarks = (): Bookmark[] => {
  if (typeof window === "undefined") return []
  try {
    return JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || "[]")
  } catch {
    return []
  }
}

const saveBookmarks = (bookmarks: Bookmark[]) => {
  if (typeof window !== "undefined") localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks))
}

const sameAyah = (b: Bookmark, surahNumber: number, ayahNumber: number) =>
  b.surahNumber === surahNumber && b.ayahNumber === ayahNumber

export const useStore = create<AppStore>((set, get) => ({
  isPlaying: false,
  currentSurah: null,
  currentAyah: null,
  qori: "Misyari Rasyid",
  currentAudioUrl: null,
  audioMode: "ayah",
  surahPlaying: false,
  surahCurrentTime: 0,
  surahTotalDuration: 0,
  ayahTimestamps: null,

  play: (surahNumber: number, ayatNumber: number, audioUrl: string, mode: AudioMode = "ayah") => {
    set(() => ({
      isPlaying: true,
      currentSurah: surahNumber,
      currentAyah: ayatNumber,
      currentAudioUrl: audioUrl,
      audioMode: mode,
      surahPlaying: mode === "surah",
    }))
  },

  pause: () =>
    set(() => ({
      isPlaying: false,
      surahPlaying: false,
    })),

  next: () => set((state) => ({ currentAyah: (state.currentAyah ?? 1) + 1 })),

  prev: () => set((state) => ({ currentAyah: (state.currentAyah ?? 1) - 1 })),

  setSurahProgress: (currentTime: number, duration: number) =>
    set(() => ({ surahCurrentTime: currentTime, surahTotalDuration: duration })),

  setSurahPlaying: (playing: boolean) => set(() => ({ surahPlaying: playing })),

  setAyahTimestamps: (surahNumber, timestamps) =>
    set((state) => ({
      ayahTimestamps: {
        ...(state.ayahTimestamps ?? {}),
        [surahNumber]: timestamps,
      },
    })),

  findAyahFromTime: (currentTime) => {
    const state = get()
    const timestamps = state.ayahTimestamps?.[state.currentSurah ?? 0]
    if (!timestamps) return null
    const match = timestamps.find((t: { ayat: number; startTime: number; endTime: number }) => currentTime >= t.startTime && currentTime < t.endTime)
    return match ? match.ayat : null
  },

  autoplaySurah: null,
  setAutoplaySurah: (surah) => set(() => ({ autoplaySurah: surah })),

  lastSurah: typeof window !== "undefined" ? parseInt(localStorage.getItem("lastSurah") || "1") : 1,
  lastAyah: typeof window !== "undefined" ? parseInt(localStorage.getItem("lastAyah") || "1") : 1,

  setLastRead: (surah: number, ayat: number) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("lastSurah", surah.toString())
      localStorage.setItem("lastAyah", ayat.toString())
    }
    set({ lastSurah: surah, lastAyah: ayat })
  },

  clearLastRead: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("lastSurah")
      localStorage.removeItem("lastAyah")
    }
    set({ lastSurah: 1, lastAyah: 1 })
  },

  bookmarks: loadBookmarks(),

  toggleBookmark: (bookmark) =>
    set((state) => {
      const exists = state.bookmarks.some((b) => sameAyah(b, bookmark.surahNumber, bookmark.ayahNumber))
      const bookmarks = exists
        ? state.bookmarks.filter((b) => !sameAyah(b, bookmark.surahNumber, bookmark.ayahNumber))
        : [{ ...bookmark, timestamp: Date.now() }, ...state.bookmarks]
      saveBookmarks(bookmarks)
      return { bookmarks }
    }),

  removeBookmark: (surahNumber, ayahNumber) =>
    set((state) => {
      const bookmarks = state.bookmarks.filter((b) => !sameAyah(b, surahNumber, ayahNumber))
      saveBookmarks(bookmarks)
      return { bookmarks }
    }),

  selectedQari: loadQari(),

  setSelectedQari: (qari) => {
    if (typeof window !== "undefined") localStorage.setItem(QARI_KEY, JSON.stringify(qari))
    set({ selectedQari: qari })
  },
}))
