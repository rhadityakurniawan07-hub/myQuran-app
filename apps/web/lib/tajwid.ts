export type TajwidRule = { cls: string; len: number; span: string; offset: number }

export type TajwidWord = { position: number; text: string; location: string; rules: TajwidRule[] }

export type AyahTajwid = { surahNumber: number; ayahNumber: number; words: TajwidWord[] }

export type RuleInfo = { ruleKey: string; name: string; description: string }

// Normalisasi input "1:1" / " 2 : 255 " → "1:1" / "2:255"; null bila format salah
export function parseReference(input: string): string | null {
  const m = input.trim().match(/^(\d{1,3})\s*:\s*(\d{1,3})$/)
  if (!m) return null
  const surah = Number(m[1])
  const ayah = Number(m[2])
  if (surah < 1 || ayah < 1) return null
  return `${surah}:${ayah}`
}

const str = (v: unknown, fallback = "") => (typeof v === "string" ? v : fallback)

// API eksternal (qurani.ai) — validasi ringan di trust boundary
export function mapAyahResponse(json: unknown): AyahTajwid {
  const data = (json as { data?: { surah_number?: unknown; ayah_number?: unknown; words?: unknown } } | null)?.data
  const words = Array.isArray(data?.words) ? (data.words as Record<string, any>[]) : []

  return {
    surahNumber: typeof data?.surah_number === "number" ? data.surah_number : 0,
    ayahNumber: typeof data?.ayah_number === "number" ? data.ayah_number : 0,
    words: words.map((w) => ({
      position: typeof w?.position === "number" ? w.position : 0,
      text: str(w?.text),
      location: str(w?.location),
      rules: Array.isArray(w?.tajweed?.rules)
        ? w.tajweed.rules.map((r: Record<string, any>) => ({
            cls: str(r?.cls),
            len: typeof r?.len === "number" ? r.len : 1,
            span: str(r?.span),
            offset: typeof r?.offset === "number" ? r.offset : 0,
          }))
        : [],
    })),
  }
}

// Kelompokkan aturan berulang dalam satu kata berdasarkan rule key
export function groupRules(rules: TajwidRule[]): { cls: string; count: number; spans: string[] }[] {
  const map = new Map<string, { cls: string; count: number; spans: string[] }>()
  for (const r of rules) {
    const g = map.get(r.cls) ?? { cls: r.cls, count: 0, spans: [] }
    g.count++
    g.spans.push(r.span)
    map.set(r.cls, g)
  }
  return [...map.values()]
}

export function mapRuleResponse(json: unknown): RuleInfo | null {
  const data = (json as { data?: { rule_key?: unknown; name?: unknown; description?: unknown } } | null)?.data
  if (!data || typeof data !== "object") return null
  const ruleKey = str(data.rule_key)
  if (!ruleKey) return null
  return { ruleKey, name: str(data.name, ruleKey), description: str(data.description) }
}
