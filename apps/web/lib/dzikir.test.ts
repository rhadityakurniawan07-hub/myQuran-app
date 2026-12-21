import { describe, it, expect } from 'vitest'
import { mapDzikirResponse } from './dzikir'

describe('mapDzikirResponse', () => {
  const sample = {
    status: 'success',
    data: {
      kategori: { id: 2, nama: 'Dzikir Pagi', slug: 'dzikir-pagi' },
      total: 1,
      page: 1,
      limit: 50,
      doa: [
        {
          id: 10,
          kategori_id: 2,
          judul: 'Ayat al-Kursi',
          arab: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ',
          latin: 'Allahu la ilaha illa huwa',
          terjemah: 'Allah, tidak ada Tuhan selain Dia.',
          fawaid: 'Barangsiapa membacanya di pagi hari...',
          catatan: null,
          sumber: 'HR. at-Tirmidzi: 2879',
          urutan: 1,
        },
      ],
    },
  }

  it('maps the API payload to typed dzikir items', () => {
    const result = mapDzikirResponse(sample)
    expect(result.kategori).toBe('Dzikir Pagi')
    expect(result.items).toHaveLength(1)
    expect(result.items[0]).toMatchObject({
      id: 10,
      judul: 'Ayat al-Kursi',
      arab: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ',
      latin: 'Allahu la ilaha illa huwa',
      terjemah: 'Allah, tidak ada Tuhan selain Dia.',
      sumber: 'HR. at-Tirmidzi: 2879',
    })
  })

  it('returns an empty list for malformed payloads without throwing', () => {
    expect(mapDzikirResponse(null)).toEqual({ kategori: 'Dzikir', items: [] })
    expect(mapDzikirResponse({ data: { doa: 'bukan array' } })).toEqual({ kategori: 'Dzikir', items: [] })
  })

  it('fills missing fields with safe defaults', () => {
    const result = mapDzikirResponse({ data: { doa: [{ judul: 'Dzikir' }] } })
    expect(result.items[0]).toMatchObject({ judul: 'Dzikir', arab: '', latin: '', terjemah: '', fawaid: null, sumber: null })
  })
})
