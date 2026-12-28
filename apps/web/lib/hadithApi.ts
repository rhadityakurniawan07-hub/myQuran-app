const BASE = "https://hadisbooks.vercel.app"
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
  try {
    const json = await fetchJson(`${BASE}/books`)
    return Array.isArray(json?.data)
  } catch {
    return false
  }
}

export type Perawi = { name: string; slug: string; total: number; id: string }
export async function listPerawi(): Promise<Perawi[]> {
  const json = await fetchJson(`${BASE}/books`)
  const arr = Array.isArray(json?.data) ? json.data : []
  return arr.map((p: any) => ({ name: p.name, slug: p.id, total: p.available, id: p.id }))
}

export type ListResult = { items: any[]; total: number }
export async function listHadis(slug: string, start: number, limit = 20): Promise<ListResult> {
  const end = start + limit - 1
  const json = await fetchJson(`${BASE}/books/${slug}?range=${start}-${end}`)
  const items = Array.isArray(json?.data) ? json.data : []
  return { items, total: json?.total ?? 0 }
}

export async function getHadis(slug: string, nomor: number): Promise<Hadis> {
  const json = await fetchJson(`${BASE}/books/${slug}/${nomor}`)
  const d = json?.data
  if (!d) return null
  return { number: d.number, arab: d.arab, terjemahan: d.id ?? "" }
}

export async function listBooks() {
  return listPerawi()
}

export async function rangeBook(kitab: string, start: number, end: number) {
  const json = await fetchJson(`${BASE}/books/${kitab}?range=${start}-${end}`)
  return json?.data ?? null
}

export async function randomBook(_kitab: string) {
  return null
}

export async function randomGlobal() {
  return null
}

export async function search(_q: string, _kitab?: string) {
  return []
}
