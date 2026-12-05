import { create } from "zustand"

// State global audio player
export type AudioState = {
  isPlaying: boolean
  currentSurah: number | null
  currentAyah: number | null
  qori: string
  audioElement: HTMLAudioElement | null
  currentAudioUrl: string | null
  play: (surahNumber: number, ayatNumber: number, audioUrl: string) => void
  pause: () => void
  next: () => void
  prev: () => void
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

export const useStore = create<AppStore>((set) => ({
  isPlaying: false,
  currentSurah: null,
  currentAyah: null,
  qori: "Misyari Rasyid",
  audioElement: null,
  currentAudioUrl: null,

  play: (surahNumber: number, ayatNumber: number, audioUrl: string) => {
    const audio = new Audio(audioUrl)
    audio.play()
    set(() => ({
      isPlaying: true,
      currentSurah: surahNumber,
      currentAyah: ayatNumber,
      audioElement: audio,
      currentAudioUrl: audioUrl,
    }))
  },

  pause: () =>
    set((state) => {
      state.audioElement?.pause()
      return {
        isPlaying: false,
        audioElement: null,
      }
    }),

  next: () => set((state) => ({ currentAyah: (state.currentAyah ?? 1) + 1 })),

  prev: () => set((state) => ({ currentAyah: (state.currentAyah ?? 1) - 1 })),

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
