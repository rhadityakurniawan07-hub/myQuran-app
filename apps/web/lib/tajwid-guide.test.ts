import { describe, it, expect } from 'vitest'
import { TAJWID_GUIDE } from './tajwid-guide'

describe('TAJWID_GUIDE', () => {
  it('has the 6 categories in the expected order', () => {
    expect(TAJWID_GUIDE.map((c) => c.title)).toEqual([
      'Hukum Nun Mati dan Tanwin',
      'Hukum Nun dan Mim Bertasydid',
      'Hukum Mim Mati',
      'Hukum Idgham',
      'Hukum Mad',
      'Hukum Ra',
    ])
  })

  it('every rule has a title and explanation', () => {
    for (const category of TAJWID_GUIDE) {
      expect(category.rules.length).toBeGreaterThan(0)
      for (const rule of category.rules) {
        expect(rule.title.trim()).not.toBe('')
        expect(rule.explanation.trim()).not.toBe('')
      }
    }
  })

  it('keeps the exact first rule of the nun/tanwin category', () => {
    const first = TAJWID_GUIDE[0]?.rules[0]
    expect(first?.title).toBe('Idzhar Halqi')
    expect(first?.letters).toBe('أ هـ ح خ ع غ')
    expect(first?.examples?.[0]).toBe('مِنْ إِنْسَانٍ')
  })
})
