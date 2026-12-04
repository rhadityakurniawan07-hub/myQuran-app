import create from "zustand"

// State global audio player
export type AudioState = {
  isPlaying: boolean
  currentSurah: number | null
  currentAyah: number | null
  qori: string
  audioElement: HTMLAudioElement | null
  play: (surahNumber: number, ayatNumber: number) => void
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

  play: (surahNumber: number, ayatNumber: number) =>
    set((state) => {
      const audio = new Audio(
        `/audio/surah${surahNumber}.mp3` // atau dari API external
      )
      audio.play()
      return {
        isPlaying: true,
        currentSurah: surahNumber,
        currentAyah: ayatNumber,
        audioElement: audio,
      }
    }),

  pause: () =>
    set((state) => {
      state.audioElement?.pause()
      return { isPlaying: false, currentSurah: null, currentAyah: null, audioElement: null }
    }),

  next: () => set({ currentAyah: (currentAyah ?? 1) + 1 }),

  prev: () => set({ currentAyah: (currentAyah ?? 1) - 1 }),

  lastSurah: parseInt(localStorage.getItem("lastSurah") || "1"),
  lastAyah: parseInt(localStorage.getItem("lastAyah") || "1"),

  setLastRead: (surah: number, ayat: number) => {
    localStorage.setItem("lastSurah", surah.toString())
    localStorage.setItem("lastAyah", ayat.toString())
    set({ lastSurah: surah, lastAyah: ayat })
  },

  clearLastRead: () => {
    localStorage.removeItem("lastSurah")
    localStorage.removeItem("lastAyah")
    set({ lastSurah: 1, lastAyah: 1 })
  },
}))
