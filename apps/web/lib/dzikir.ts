export type Dzikir = {
  id: number
  judul: string
  arab: string
  latin: string
  terjemah: string
  fawaid: string | null
  sumber: string | null
}

export type DzikirData = {
  kategori: string
  items: Dzikir[]
}

type RawDzikir = Partial<Record<keyof Dzikir, unknown>>

// API eksternal (api.ahmadsanusi.com) — validasi ringan di trust boundary
export function mapDzikirResponse(json: unknown): DzikirData {
  const data = (json as { data?: { kategori?: { nama?: unknown }; doa?: unknown } } | null)?.data
  const doa = Array.isArray(data?.doa) ? (data.doa as RawDzikir[]) : []
  const str = (v: unknown, fallback = "") => (typeof v === "string" ? v : fallback)

  return {
    kategori: str(data?.kategori?.nama, "Dzikir"),
    items: doa.map((d, i) => ({
      id: typeof d.id === "number" ? d.id : i,
      judul: str(d.judul),
      arab: str(d.arab),
      latin: str(d.latin),
      terjemah: str(d.terjemah),
      fawaid: str(d.fawaid) || null,
      sumber: str(d.sumber) || null,
    })),
  }
}
