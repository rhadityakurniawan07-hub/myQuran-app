import { describe, it, expect } from 'vitest'
import { parseReference, mapAyahResponse, groupRules, mapRuleResponse } from './tajwid'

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

describe('mapAyahResponse', () => {
  const sample = {
    code: 200,
    status: 'OK',
    data: {
      surah_number: 1,
      ayah_number: 1,
      words: [
        {
          position: 1,
          text: 'بِسۡمِ',
          location: '1:1:1',
          tajweed: { text: 'بِسۡمِ', rules: [] },
        },
        {
          position: 2,
          text: 'ٱللَّهِ',
          location: '1:1:2',
          tajweed: {
            text: 'ٱللَّهِ',
            rules: [
              { cls: 'ham_wasl_silent', len: 1, span: 'ٱ', offset: 1 },
              { cls: 'tarqeeq', len: 1, span: 'ل', offset: 5 },
            ],
          },
        },
      ],
    },
  }

  it('maps words and rules', () => {
    const result = mapAyahResponse(sample)
    expect(result.surahNumber).toBe(1)
    expect(result.ayahNumber).toBe(1)
    expect(result.words).toHaveLength(2)
    expect(result.words[1]).toMatchObject({
      position: 2,
      text: 'ٱللَّهِ',
      location: '1:1:2',
      rules: [
        { cls: 'ham_wasl_silent', len: 1, span: 'ٱ', offset: 1 },
        { cls: 'tarqeeq', len: 1, span: 'ل', offset: 5 },
      ],
    })
  })

  it('returns safe defaults for malformed payloads', () => {
    expect(mapAyahResponse(null)).toEqual({ surahNumber: 0, ayahNumber: 0, words: [] })
    expect(mapAyahResponse({ data: { words: 'bukan array' } }).words).toEqual([])
  })
})

describe('groupRules', () => {
  it('groups repeated rules and counts them', () => {
    const grouped = groupRules([
      { cls: 'madd_normal', len: 1, span: 'ا', offset: 1 },
      { cls: 'tafkheem', len: 1, span: 'ر', offset: 3 },
      { cls: 'madd_normal', len: 1, span: 'ٰ', offset: 5 },
    ])
    expect(grouped).toHaveLength(2)
    expect(grouped[0]).toEqual({ cls: 'madd_normal', count: 2, spans: ['ا', 'ٰ'] })
    expect(grouped[1]).toEqual({ cls: 'tafkheem', count: 1, spans: ['ر'] })
  })
})

describe('mapRuleResponse', () => {
  it('maps a rule payload', () => {
    expect(
      mapRuleResponse({
        code: 200,
        status: 'OK',
        data: { rule_key: 'noon_ghunnah', name: 'Ghunnah Nun Tasydid', description: 'Dengung 2 harakat.' },
      }),
    ).toEqual({ ruleKey: 'noon_ghunnah', name: 'Ghunnah Nun Tasydid', description: 'Dengung 2 harakat.' })
  })

  it('returns null when no rule data', () => {
    expect(mapRuleResponse(null)).toBeNull()
    expect(mapRuleResponse({ code: 404, status: 'Error', data: "Tajweed rule 'x' not found" })).toBeNull()
  })
})
