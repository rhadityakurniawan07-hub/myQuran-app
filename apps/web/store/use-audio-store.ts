import { create } from "zustand"

export type AudioMode = "ayah" | "surah"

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
}

// State last read (dibaca dari localStorage + bisa sinkronisasi ke backend)
export type LastReadState = {
  lastSurah: number
  lastAyah: number
  setLastRead: (surah: number, ayat: number) => void
  clearLastRead: () => void
}

// Gabungan semua state
export type AppStore = AudioState & LastReadState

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
}))
