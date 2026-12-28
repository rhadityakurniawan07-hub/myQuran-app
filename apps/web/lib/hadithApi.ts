const BASE = "https://api-hadis-indonesia.vercel.app"
const TIMEOUT = 10000
const cache = new Map<string, unknown>()

export type Hadis = { number: number; arab: string; terjemahan: string } | null

async function fetchJson(url: string): Promise<any> {
  if (cache.has(url)) return cache.get(url)
  let lastErr: unknown
  for (let i = 0; i < 3; i++) {
    try {
      const ctrl = new AbortController()
      const t = setTimeout(() => ctrl.abort(), TIMEOUT)
      const res = await fetch(url, { signal: ctrl.signal })
      clearTimeout(t)
      if (res.status === 404) {
        cache.set(url, null)
        return null
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const json = await res.json()
      cache.set(url, json)
      return json
    } catch (e) {
      lastErr = e
      if (i < 2) await new Promise(r => setTimeout(r, 800))
    }
  }
  throw lastErr
}

export async function ping() {
  const json = await fetchJson(`${BASE}/ping`)
  return json?.status === "ok"
}

export type Perawi = { name: string; slug: string; total: number; id: number }
export async function listPerawi(): Promise<Perawi[]> {
  const json = await fetchJson(`${BASE}/hadith`)
  const arr = Array.isArray(json?.data) ? json.data : []
  return arr.map((p: any) => ({ name: p.name, slug: p.slug, total: p.total, id: p.id }))
}

export async function listHadis(perawi: string, page = 1, limit = 20) {
  const json = await fetchJson(`${BASE}/hadith/${perawi}?page=${page}&limit=${limit}`)
  const items = Array.isArray(json?.data?.items) ? json.data.items : []
  return { items, pagination: json?.data?.pagination ?? null }
}

export async function getHadis(perawi: string, nomor: number): Promise<Hadis> {
  const json = await fetchJson(`${BASE}/hadith/${perawi}/${nomor}`)
  const c = json?.data?.contents
  if (!c) return null
  return { number: c.number, arab: c.arab, terjemahan: c.id ?? c.terjemahan ?? "" }
}

export async function listBooks() {
  const json = await fetchJson(`${BASE}/books`)
  return json?.data ?? json
}

export async function rangeBook(kitab: string, start: number, end: number) {
  const json = await fetchJson(`${BASE}/books/${kitab}/range/${start}-${end}`)
  return json?.data ?? json
}

export async function randomBook(kitab: string) {
  const json = await fetchJson(`${BASE}/books/${kitab}/random`)
  return json?.data ?? json
}

export async function randomGlobal() {
  const json = await fetchJson(`${BASE}/random`)
  return json?.data ?? json
}

export async function search(q: string, kitab?: string) {
  const url = `${BASE}/api/search?q=${encodeURIComponent(q)}${kitab ? `&book=${encodeURIComponent(kitab)}` : ""}`
  const json = await fetchJson(url)
  return json?.data ?? json
}
