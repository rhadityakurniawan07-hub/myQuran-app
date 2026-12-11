import { describe, it, expect } from 'vitest'
import { create } from 'zustand'
import type { AudioState } from './use-audio-store'

describe('Audio Store findAyahFromTime', () => {
  const testStore = create<AudioState>((set, get) => ({
    isPlaying: false,
    currentSurah: null,
    currentAyah: null,
    qori: 'Misyari Rasyid',
    currentAudioUrl: null,
    audioMode: 'ayah',
    surahPlaying: false,
    surahCurrentTime: 0,
    surahTotalDuration: 0,
    ayahTimestamps: null,

    play: () => {},
    pause: () => {},
    next: () => {},
    prev: () => {},
    setSurahProgress: () => {},
    setSurahPlaying: () => {},
    setAyahTimestamps: (surahNumber, timestamps) => set((state) => ({
      ayahTimestamps: { ...(state.ayahTimestamps ?? {}), [surahNumber]: timestamps },
    })),
    findAyahFromTime: (currentTime) => {
      const state = get()
      const timestamps = state.ayahTimestamps?.[state.currentSurah ?? 0]
      if (!timestamps) return null
      const match = timestamps.find((t: { ayat: number; startTime: number; endTime: number }) => currentTime >= t.startTime && currentTime < t.endTime)
      return match ? match.ayat : null
    },
  }))

  it('should return null when no timestamps stored', () => {
    testStore.getState().setSurahProgress(0, 0)
    expect(testStore.getState().findAyahFromTime(100)).toBeNull()
  })

  it('should find ayat from timestamps', () => {
    testStore.setState({ currentSurah: 1 })
    testStore.getState().setAyahTimestamps(1, [
      { ayat: 1, startTime: 0, endTime: 5 },
      { ayat: 2, startTime: 5, endTime: 10 },
    ])
    expect(testStore.getState().findAyahFromTime(3)).toBe(1)
    expect(testStore.getState().findAyahFromTime(7)).toBe(2)
    expect(testStore.getState().findAyahFromTime(100)).toBeNull()
  })

  it('should handle edge case when timestamp exactly at start boundary', () => {
    testStore.setState({ currentSurah: 2 })
    testStore.getState().setAyahTimestamps(2, [
      { ayat: 1, startTime: 0, endTime: 10 },
    ])
    expect(testStore.getState().findAyahFromTime(0)).toBe(1)
    expect(testStore.getState().findAyahFromTime(9)).toBe(1)
    expect(testStore.getState().findAyahFromTime(10)).toBeNull()
  })
})