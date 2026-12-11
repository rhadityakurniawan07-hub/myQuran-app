import { describe, it, expect } from 'vitest'
import { shouldShowBasmalah } from './basmalah'

describe('shouldShowBasmalah', () => {
  it('should show basmalah for normal surahs', () => {
    expect(shouldShowBasmalah(2)).toBe(true)
    expect(shouldShowBasmalah(114)).toBe(true)
  })

  it('should hide basmalah for surah 1 (Al-Fatihah)', () => {
    expect(shouldShowBasmalah(1)).toBe(false)
  })

  it('should hide basmalah for surah 9 (At-Tawbah)', () => {
    expect(shouldShowBasmalah(9)).toBe(false)
  })
})