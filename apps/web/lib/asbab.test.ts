import { describe, expect, it } from "vitest"
import { extractAsbab, pickAsbabField } from "./asbab"

describe("pickAsbabField", () => {
  it("returns string asbab", () => {
    const res = pickAsbabField({ data: { asbabun_nuzul: "Ada riwayat." } })
    expect(res).toEqual(["Ada riwayat."])
  })
  it("returns array items", () => {
    const res = pickAsbabField({ data: { asbabun_nuzul: ["A", "B"] } })
    expect(res).toEqual(["A", "B"])
  })
  it("returns nested object text", () => {
    const res = pickAsbabField({ data: { asbabun_nuzul: { text: "Isi" } } })
    expect(res).toEqual(["Isi"])
  })
})

describe("extractAsbab", () => {
  it("prefers direct field", () => {
    const res = extractAsbab({ data: { asbabun_nuzul: "Langsung" } })
    expect(res).toEqual([{ text: "Langsung", source: "asbabun_nuzul" }])
  })
  it("falls back to tafsir keyword", () => {
    const r = extractAsbab({ data: { tafsir_tahlili: "Pendahuluan. Banyak riwayat tentang sebab turunnya ayat ini, yaitu ketika sahabat bertanya. Penutup." } })
    expect(r).toHaveLength(1)
    expect((r[0] as { source?: string }).source).toBe("tafsir_tahlili")
    expect((r[0] as { text?: string }).text).toMatch(/sebab turunnya/i)
  })
  it("returns empty when nothing found", () => {
    expect(extractAsbab({ data: { tafsir_tahlili: "Penjelasan umum tanpa konteks khusus." } })).toEqual([])
  })
})