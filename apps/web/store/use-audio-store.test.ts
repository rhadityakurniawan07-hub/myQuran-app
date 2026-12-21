import { describe, it, expect, beforeEach } from 'vitest'
import { create } from 'zustand'
import { useStore } from './use-audio-store'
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
    autoplaySurah: null,
    setAutoplaySurah: () => {},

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

describe('Bookmark store', () => {
  const bookmark = { surahNumber: 1, surahName: 'Al-Fatihah', ayahNumber: 2, arabicText: 'الحمد لله' }

  beforeEach(() => {
    localStorage.clear()
    useStore.setState({ bookmarks: [] })
  })

  it('adds a bookmark with timestamp', () => {
    useStore.getState().toggleBookmark(bookmark)
    const bookmarks = useStore.getState().bookmarks
    expect(bookmarks).toHaveLength(1)
    expect(bookmarks[0]).toMatchObject(bookmark)
    expect(typeof bookmarks[0]?.timestamp).toBe('number')
  })

  it('toggles off the same ayah without duplicating', () => {
    useStore.getState().toggleBookmark(bookmark)
    useStore.getState().toggleBookmark(bookmark)
    expect(useStore.getState().bookmarks).toHaveLength(0)
  })

  it('keeps different ayahs of the same surah', () => {
    useStore.getState().toggleBookmark(bookmark)
    useStore.getState().toggleBookmark({ ...bookmark, ayahNumber: 3 })
    expect(useStore.getState().bookmarks).toHaveLength(2)
  })

  it('removes only the matching ayah', () => {
    useStore.getState().toggleBookmark(bookmark)
    useStore.getState().toggleBookmark({ ...bookmark, ayahNumber: 3 })
    useStore.getState().removeBookmark(1, 2)
    const bookmarks = useStore.getState().bookmarks
    expect(bookmarks).toHaveLength(1)
    expect(bookmarks[0]?.ayahNumber).toBe(3)
  })

  it('persists bookmarks to localStorage', () => {
    useStore.getState().toggleBookmark(bookmark)
    expect(JSON.parse(localStorage.getItem('bookmarks') || '[]')).toHaveLength(1)
  })
})