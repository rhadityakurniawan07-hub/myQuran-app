export type AsbabItem = { text: string; source: "asbabun_nuzul" | "tafsir_tahlili" | "tafsir_wajiz" | "tafsir" }

const KEY_RE = /(asbab(?:un| al)?[ -]?nuzul|sebab(?:-sebab)?\s+turunnya|sabab nuzul|latar belakang turun(?:nya)?|konteks turun(?:nya)?)/i

export function cleanText(v: unknown): string {
  if (typeof v !== "string") return ""
  return v.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
}

export function pickAsbabField(data: unknown): string[] {
  const d = data as Record<string, unknown> | null
  const root = (d?.data ?? d) as Record<string, unknown> | null
  const nested = root?.asbabun_nuzul as Record<string, unknown> | string | string[] | undefined
  const candidates: unknown[] = [
    root?.asbabun_nuzul,
    root?.asbabunNuzul,
    root?.asbab_nuzul,
    root?.sabab_nuzul,
    root?.asbab,
    typeof nested === "object" && nested && !Array.isArray(nested) ? nested.text : undefined,
    typeof nested === "object" && nested && !Array.isArray(nested) ? nested.deskripsi : undefined,
    typeof nested === "object" && nested && !Array.isArray(nested) ? nested.content : undefined,
  ]
  const out: string[] = []
  for (const c of candidates) {
    if (typeof c === "string") {
      const t = cleanText(c)
      if (t) out.push(t)
    } else if (Array.isArray(c)) {
      for (const item of c) {
        if (typeof item === "string") {
          const t = cleanText(item)
          if (t) out.push(t)
        } else if (item && typeof item === "object") {
          const o = item as Record<string, unknown>
          const t = cleanText(o.text ?? o.deskripsi ?? o.content ?? o.asbabun_nuzul)
          if (t) out.push(t)
        }
      }
    } else if (c && typeof c === "object") {
      const o = c as Record<string, unknown>
      const t = cleanText(o.text ?? o.deskripsi ?? o.content)
      if (t) out.push(t)
    }
  }
  return [...new Set(out)]
}

function extractFromTafsir(text: string): string | null {
  const plain = cleanText(text)
  if (!plain || !KEY_RE.test(plain)) return null
  const m = plain.match(KEY_RE)
  if (!m || m.index === undefined) return null
  const start = Math.max(0, plain.lastIndexOf(".", m.index) + 1)
  const chunk = plain.slice(start).trim()
  // take up to ~1200 chars around the mention, cut at sentence boundary when possible
  if (chunk.length <= 1200) return chunk
  const cut = chunk.slice(0, 1200)
  const lastDot = cut.lastIndexOf(". ")
  return (lastDot > 200 ? cut.slice(0, lastDot + 1) : cut).trim() + "…"
}

export function extractAsbab(root: Record<string, unknown> | null): AsbabItem[] {
  const direct = pickAsbabField(root)
  if (direct.length) return direct.map((text) => ({ text, source: "asbabun_nuzul" as const }))
  const fields: Array<["tafsir_tahlili" | "tafsir_wajiz" | "tafsir", unknown]> = [
    ["tafsir_tahlili", root?.tafsir_tahlili],
    ["tafsir_wajiz", root?.tafsir_wajiz],
    ["tafsir", root?.tafsir],
  ]
  for (const [source, val] of fields) {
    if (typeof val !== "string") continue
    const found = extractFromTafsir(val)
    if (found) return [{ text: found, source }]
  }
  return []
}

export function ayahRef(root: Record<string, unknown> | null): string {
  if (!root) return ""
  const direct = root.ayat ?? root.ayah ?? root.ayah_number ?? root.ayahs
  if (typeof direct === "string" || typeof direct === "number") return String(direct)
  if (Array.isArray(direct)) return direct.join(", ")
  return ""
}
