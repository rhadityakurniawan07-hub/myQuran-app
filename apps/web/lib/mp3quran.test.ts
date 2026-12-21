import { describe, it, expect } from 'vitest'
import { toQariOptions, surahAudioUrl, findDefaultQari } from './mp3quran'

describe('toQariOptions', () => {
  const sample = {
    reciters: [
      {
        id: 1,
        name: 'Musyari al afasiy',
        moshaf: [
          { id: 10, name: 'Riwayat Hafs - Murattal', server: 'https://cdn.mp3quran.net/audio/afasi/r1/', surah_total: 114 },
        ],
      },
      {
        id: 2,
        name: 'Qari Sebagian',
        moshaf: [
          { id: 20, name: 'Hafs', server: 'https://cdn.mp3quran.net/audio/part/', surah_total: 4 },
          { id: 21, name: 'Hafs Mujawwad', server: 'https://cdn.mp3quran.net/audio/part2/', surah_total: 114 },
        ],
      },
      {
        id: 3,
        name: 'Tanpa Moshaf Penuh',
        moshaf: [{ id: 30, name: 'Hafs', server: 'https://cdn.mp3quran.net/audio/x/', surah_total: 7 }],
      },
    ],
  }

  it('only keeps reciters with a 114-surah moshaf', () => {
    const options = toQariOptions(sample)
    expect(options).toHaveLength(2)
    expect(options.map((o) => o.id)).toEqual([1, 2])
  })

  it('picks the full moshaf when the first one is partial', () => {
    const options = toQariOptions(sample)
    expect(options[1]).toMatchObject({ id: 2, moshafName: 'Hafs Mujawwad', server: 'https://cdn.mp3quran.net/audio/part2/' })
  })

  it('returns an empty list for malformed payloads', () => {
    expect(toQariOptions(null)).toEqual([])
    expect(toQariOptions({ reciters: 'bukan array' })).toEqual([])
  })
})

describe('surahAudioUrl', () => {
  it('pads the surah number to three digits', () => {
    expect(surahAudioUrl('https://server8.mp3quran.net/afs/', 1)).toBe('https://server8.mp3quran.net/afs/001.mp3')
    expect(surahAudioUrl('https://server8.mp3quran.net/afs/', 114)).toBe('https://server8.mp3quran.net/afs/114.mp3')
  })

  it('handles server urls without trailing slash', () => {
    expect(surahAudioUrl('https://cdn.mp3quran.net/audio/x', 2)).toBe('https://cdn.mp3quran.net/audio/x/002.mp3')
  })
})

describe('findDefaultQari', () => {
  const mk = (name: string) => ({ id: 1, name, moshafName: 'Hafs', server: 'https://x/' })

  it('prefers Alafasy across transliterations', () => {
    expect(findDefaultQari([mk('Ibrahim al akhdhar'), mk('Musyari al afasiy')])?.name).toBe('Musyari al afasiy')
    expect(findDefaultQari([mk('Mishary Alafasy')])?.name).toBe('Mishary Alafasy')
  })

  it('falls back to the first reciter', () => {
    expect(findDefaultQari([mk('Ibrahim al akhdhar')])?.name).toBe('Ibrahim al akhdhar')
    expect(findDefaultQari([])).toBeNull()
  })
})
