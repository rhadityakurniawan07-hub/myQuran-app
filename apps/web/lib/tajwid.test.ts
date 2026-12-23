import { describe, it, expect } from 'vitest'
import {
  parseReference,
  sanitizeTajweedHtml,
  extractTajweedClasses,
  extractTajweedExamples,
  describeTajwidClass,
  TAJWID_DICTIONARY,
} from './tajwid'

describe('parseReference', () => {
  it('normalizes surah:ayah input', () => {
    expect(parseReference('1:1')).toBe('1:1')
    expect(parseReference(' 2 : 255 ')).toBe('2:255')
    expect(parseReference('01:01')).toBe('1:1')
  })

  it('rejects invalid input', () => {
    expect(parseReference('')).toBeNull()
    expect(parseReference('255')).toBeNull()
    expect(parseReference('0:1')).toBeNull()
    expect(parseReference('1:2:3')).toBeNull()
    expect(parseReference('abc')).toBeNull()
  })
})

describe('sanitizeTajweedHtml', () => {
  it('keeps tajweed tags and normalizes unquoted classes', () => {
    expect(sanitizeTajweedHtml('عَ<tajweed class=ghunnah>مّ</tajweed>َ')).toBe(
      'عَ<tajweed class="ghunnah">مّ</tajweed>َ',
    )
  })

  it('keeps the end span for the ayah number', () => {
    expect(sanitizeTajweedHtml('نَ <span class=end>١</span>')).toBe('نَ <span class="end">١</span>')
  })

  it('escapes disallowed tags and strips dangerous attributes', () => {
    const input = '<script>alert(1)</script><tajweed class="ghunnah" onclick="x()">a</tajweed>'
    expect(sanitizeTajweedHtml(input)).toBe('&lt;script&gt;alert(1)&lt;/script&gt;<tajweed class="ghunnah">a</tajweed>')
  })

  it('rejects invalid class values and non-end spans', () => {
    expect(sanitizeTajweedHtml('<tajweed class="evil onclick">x</tajweed>')).toBe(
      '&lt;tajweed class=&quot;evil onclick&quot;&gt;x</tajweed>',
    )
    expect(sanitizeTajweedHtml('<span class="other">x</span>')).toBe('&lt;span class=&quot;other&quot;&gt;x</span>')
  })

  it('leaves plain text untouched', () => {
    expect(sanitizeTajweedHtml('بِسۡمِ ٱللَّهِ')).toBe('بِسۡمِ ٱللَّهِ')
  })
})

describe('extractTajweedClasses', () => {
  it('returns unique classes without the end marker', () => {
    const html =
      '<tajweed class=ghunnah>مّ</tajweed><tajweed class="madda_obligatory">ا</tajweed><tajweed class=ghunnah>ن</tajweed> <span class=end>١</span>'
    expect(extractTajweedClasses(html)).toEqual(['ghunnah', 'madda_obligatory'])
  })

  it('returns an empty list when there are no tajweed tags', () => {
    expect(extractTajweedClasses('نَصٌّ')).toEqual([])
  })
})

describe('extractTajweedExamples', () => {
  it('keeps the first inner text per class', () => {
    const html =
      '<tajweed class=ghunnah>مّ</tajweed>َ <tajweed class="ghunnah">نّ</tajweed><tajweed class=madda_obligatory>َا</tajweed>'
    expect(extractTajweedExamples(html)).toEqual({ ghunnah: 'مّ', madda_obligatory: 'َا' })
  })

  it('returns an empty object when there are no tajweed tags', () => {
    expect(extractTajweedExamples('نَصٌّ')).toEqual({})
  })
})

describe('describeTajwidClass', () => {
  it('returns Indonesian name and description from the dictionary', () => {
    expect(describeTajwidClass('ghunnah')).toEqual(TAJWID_DICTIONARY.ghunnah)
    expect(describeTajwidClass('ghunnah').name).toBe('Ghunnah')
    expect(describeTajwidClass('qalaqah').name).toBe('Qalqalah')
  })

  it('falls back for unknown classes', () => {
    const info = describeTajwidClass('rule_baru')
    expect(info.name).toBe('rule_baru')
    expect(info.description).toContain('Belum ada penjelasan')
  })
})
