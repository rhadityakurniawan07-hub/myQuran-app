import { describe, it, expect } from 'vitest'
import {
  parseReference,
  mapAyahResponse,
  groupRules,
  mapRulesResponse,
  describeRule,
  categorizeRule,
  categorizeAyah,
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

describe('mapAyahResponse', () => {
  const sample = {
    code: 200,
    status: 'OK',
    data: {
      surah_number: 1,
      ayah_number: 1,
      words: [
        { position: 1, text: 'بِسۡمِ', location: '1:1:1', tajweed: { text: 'بِسۡمِ', rules: [] } },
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
      { cls: 'madda_normal', len: 1, span: 'ا', offset: 1 },
      { cls: 'tafkheem', len: 1, span: 'ر', offset: 3 },
      { cls: 'madda_normal', len: 1, span: 'ٰ', offset: 5 },
    ])
    expect(grouped).toHaveLength(2)
    expect(grouped[0]).toEqual({ cls: 'madda_normal', count: 2, spans: ['ا', 'ٰ'] })
    expect(grouped[1]).toEqual({ cls: 'tafkheem', count: 1, spans: ['ر'] })
  })
})

describe('mapRulesResponse', () => {
  it('maps rule_key to Indonesian name and description', () => {
    const result = mapRulesResponse({
      code: 200,
      status: 'OK',
      data: [
        { rule_key: 'noon_ghunnah', name: 'Ghunnah Nun Tasydid', description: 'Dengung 2 harakat.' },
        { rule_key: 'meem_ghunnah', name: 'Ghunnah Mim Tasydid', description: 'Dengung pada mim.' },
      ],
    })
    expect(Object.keys(result)).toEqual(['noon_ghunnah', 'meem_ghunnah'])
    expect(result.noon_ghunnah).toEqual({ name: 'Ghunnah Nun Tasydid', description: 'Dengung 2 harakat.' })
  })

  it('returns an empty object for malformed payloads', () => {
    expect(mapRulesResponse(null)).toEqual({})
    expect(mapRulesResponse({ data: 'bukan array' })).toEqual({})
  })
})

describe('describeRule', () => {
  it('prefers names from the API over the local dictionary', () => {
    const fromApi = { ghunnah: { name: 'Dari API', description: 'Penjelasan API' } }
    expect(describeRule('ghunnah', fromApi)).toEqual({ name: 'Dari API', description: 'Penjelasan API' })
  })

  it('falls back to the local dictionary and then to a generic entry', () => {
    expect(describeRule('ghunnah', {})).toEqual(TAJWID_DICTIONARY.ghunnah)
    expect(describeRule('rule_tak_dikenal', {}).name).toBe('rule_tak_dikenal')
  })
})

describe('categorizeRule', () => {
  it('maps nun/tanwin rules to their category', () => {
    expect(categorizeRule('ikhafa_noon')).toEqual({ category: 'Hukum Nun Mati dan Tanwin', subRule: 'Ikhfa Haqiqi' })
    expect(categorizeRule('idgham_wo_ghunnah')).toEqual({
      category: 'Hukum Nun Mati dan Tanwin',
      subRule: 'Idgham Bilaghunnah',
    })
  })

  it('maps mim mati before generic idgham', () => {
    expect(categorizeRule('idgham_shafawi')).toEqual({ category: 'Hukum Mim Mati', subRule: 'Idgham Mimi / Mutamatsilain' })
  })

  it('maps mad, ra, hamzah wasal and qalqalah', () => {
    expect(categorizeRule('madd_normal')).toEqual({ category: 'Hukum Mad', subRule: "Mad Thabi'i / Mad Asli" })
    expect(categorizeRule('madd_arid_lissukun')).toEqual({ category: 'Hukum Mad', subRule: 'Mad Arid Lissukun' })
    expect(categorizeRule('tafkheem')).toEqual({ category: 'Hukum Ra', subRule: 'Tafkhim' })
    expect(categorizeRule('ham_wasl_silent')).toEqual({
      category: 'Bacaan Khusus / Aturan Tambahan',
      subRule: 'Hamzah Wasal',
    })
    expect(categorizeRule('qalaqah')).toEqual({ category: 'Qalqalah', subRule: 'Qalqalah' })
  })

  it('falls back by prefix and to Bacaan Khusus', () => {
    expect(categorizeRule('madd_silah_kubra')).toEqual({ category: 'Hukum Mad', subRule: 'Mad Lainnya' })
    expect(categorizeRule('idgham_tak_dikenal')).toEqual({ category: 'Hukum Idgham', subRule: 'Idgham Lainnya' })
    expect(categorizeRule('slnt_iltiqaa_sakinayn')).toEqual({
      category: 'Bacaan Khusus / Aturan Tambahan',
      subRule: 'Hukum Lainnya',
    })
  })
})

describe('categorizeAyah', () => {
  const words = [
    {
      position: 1,
      text: 'ٱللَّهِ',
      location: '1:1:2',
      rules: [{ cls: 'tafkheem', len: 1, span: 'ل', offset: 5 }],
    },
    {
      position: 2,
      text: 'ٱلرَّحۡمَٰنِ',
      location: '1:1:3',
      rules: [
        { cls: 'tafkheem', len: 1, span: 'ر', offset: 5 },
        { cls: 'madd_normal', len: 1, span: 'ٰ', offset: 19 },
      ],
    },
  ]

  it('groups occurrences by unique class', () => {
    const result = categorizeAyah(words)
    expect(result).toHaveLength(2)
    const tafkhim = result.find((r) => r.cls === 'tafkheem')
    expect(tafkhim?.category).toBe('Hukum Ra')
    expect(tafkhim?.occurrences).toEqual([
      { location: '1:1:2', span: 'ل' },
      { location: '1:1:3', span: 'ر' },
    ])
  })

  it('returns an empty list when the ayah has no rules', () => {
    expect(categorizeAyah([{ position: 1, text: 'ا', location: '1:1:1', rules: [] }])).toEqual([])
  })
})
