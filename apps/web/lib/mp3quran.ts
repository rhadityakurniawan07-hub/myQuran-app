export type Moshaf = {
  id: number
  name: string
  server: string
  surah_total: number
}

export type Reciter = {
  id: number
  name: string
  moshaf: Moshaf[]
}

export type QariOption = {
  id: number
  name: string
  moshafName: string
  server: string
}

// Ambil semua qari yang punya moshaf 114 surah penuh (30 juz) dari respons Mp3Quran v3
export function toQariOptions(json: unknown): QariOption[] {
  const reciters = (json as { reciters?: Reciter[] } | null)?.reciters
  if (!Array.isArray(reciters)) return []
  return reciters.flatMap((r) => {
    const moshaf = (r.moshaf ?? []).find((m) => m.surah_total === 114)
    if (!moshaf) return []
    return [{ id: r.id, name: r.name, moshafName: moshaf.name, server: moshaf.server }]
  })
}

// URL audio satu surah penuh: {server}/001.mp3
export function surahAudioUrl(server: string, surahNumber: number): string {
  return `${server.replace(/\/$/, "")}/${String(surahNumber).padStart(3, "0")}.mp3`
}

// Default: Alafasy bila ada (berbagai transliterasi), kalau tidak reciter pertama
export function findDefaultQari(options: QariOption[]): QariOption | null {
  return options.find((q) => /afas/i.test(q.name)) ?? options[0] ?? null
}
