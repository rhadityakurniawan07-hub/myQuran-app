"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { BookOpen, ChevronDown, Info, Loader2, Search } from "lucide-react"
import { parseReference } from "@/lib/tajwid"

const arabFont = "'Amiri', 'Scheherazade New', 'Noto Naskh Arabic', 'Traditional Arabic', serif"

type SurahInfo = { nomor: number; nama: string; namaArab: string; jumlahAyat: number }
type AsbabItem = { text: string; source: "asbabun_nuzul" | "tafsir_tahlili" | "tafsir_wajiz" | "tafsir" }
type AyahAsbab = { ayahNumber: number; arabicText: string; translation: string; asbab: AsbabItem[] }
type SurahPayload = { surahNumber: number; surahName: string; totalAyat: number; ayats: AyahAsbab[]; source: string; keyMissing?: boolean; error?: string }
type AyahDetail = { surahNumber: number; ayahNumber: number; surahName: string; arabicText: string; translation: string; asbab: AsbabItem[]; source: string; keyMissing?: boolean; error?: string }

const sourceLabel: Record<AsbabItem["source"], string> = {
  asbabun_nuzul: "Asbabun Nuzul",
  tafsir_tahlili: "Dikutip dari Tafsir Tahlili (Ahmad Sanusi API)",
  tafsir_wajiz: "Dikutip dari Tafsir Wajiz (Ahmad Sanusi API)",
  tafsir: "Dikutip dari Tafsir (Ahmad Sanusi API)",
}

function AsbabBlock({ items }: { items: AsbabItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 dark:border-slate-700/70 dark:bg-slate-950/35">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-300">{sourceLabel[item.source]}</p>
          <p className="whitespace-pre-line text-sm leading-7 text-slate-700 dark:text-slate-200 sm:text-[15px]">{item.text}</p>
        </div>
      ))}
    </div>
  )
}

export default function AsbabunNuzulClient() {
  const [surahs, setSurahs] = useState<SurahInfo[]>([])
  const [surahsLoading, setSurahsLoading] = useState(true)
  const [surahPayloads, setSurahPayloads] = useState<Record<number, SurahPayload>>({})
  const [loadingSurahId, setLoadingSurahId] = useState<number | null>(null)
  const [query, setQuery] = useState("")

  const [refInput, setRefInput] = useState("2:187")
  const [ayahData, setAyahData] = useState<AyahDetail | null>(null)
  const [ayahLoading, setAyahLoading] = useState(false)
  const [ayahError, setAyahError] = useState<string | null>(null)

  useEffect(() => {
    fetch("/api/asbabun-nuzul/surahs")
      .then((r) => r.json())
      .then((j) => { if (Array.isArray(j?.surahs)) setSurahs(j.surahs) })
      .catch(() => {})
      .finally(() => setSurahsLoading(false))
  }, [])

  const loadSurahData = useCallback(async (id: number) => {
    if (surahPayloads[id]) return
    setLoadingSurahId(id)
    try {
      const res = await fetch(`/api/asbabun-nuzul/surah/${id}`)
      const json = (await res.json()) as SurahPayload
      if (res.ok) setSurahPayloads((p) => ({ ...p, [id]: json }))
    } catch {}
    finally { setLoadingSurahId(null) }
  }, [surahPayloads])

  useEffect(() => {}, [])

  const searchAyah = useCallback(async (raw: string) => {
    const ref = parseReference(raw)
    if (!ref) { setAyahError("Format harus surah:ayah, contoh 2:187."); return }
    setRefInput(ref)
    setAyahLoading(true)
    setAyahError(null)
    setAyahData(null)
    try {
      const res = await fetch(`/api/asbabun-nuzul/${ref}`)
      const json = (await res.json()) as AyahDetail
      if (!res.ok) { setAyahError((json as { error?: string }).error || "Gagal memuat ayat."); return }
      setAyahData(json)
    } catch {
      setAyahError("Gagal menghubungi server. Coba lagi.")
    } finally {
      setAyahLoading(false)
    }
  }, [])



  const filteredSurahs = useMemo(() => {
    const q = query.toLowerCase()
    if (!q) return surahs
    return surahs.filter((s) => s.nama.toLowerCase().includes(q))
  }, [surahs, query])

  return (
    <div className="space-y-4">
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari surah..."
          className="w-full pl-9 pr-4 py-3 rounded-2xl bg-white dark:bg-slate-800 border border-emerald-100 dark:border-emerald-900/20 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all"
        />
      </div>
      <div className="grid grid-cols-1 gap-4">
        {filteredSurahs.map((s) => (
          <details key={s.nomor} className="group bg-white dark:bg-slate-800 rounded-2xl border border-amber-50 dark:border-amber-900/10 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)]" onToggle={(e) => { if ((e.target as HTMLDetailsElement).open) void loadSurahData(s.nomor) }}>
            <summary className="cursor-pointer list-none flex items-center justify-between gap-3 p-5">
              <span className="min-w-0">
                <span className="block font-bold text-gray-900 dark:text-slate-100">{s.nomor}. {s.nama}</span>
              </span>
              <ChevronDown className="w-4 h-4 shrink-0 text-gray-400 transition-transform group-open:rotate-180" />
            </summary>
            <div className="px-5 pb-5 space-y-4">
              {loadingSurahId === s.nomor && <p className="text-sm text-slate-500">Memuat...</p>}
              {surahPayloads[s.nomor]?.ayats?.map((a) => (
                <div key={a.ayahNumber} className="rounded-2xl border border-slate-200/80 bg-slate-50/40 p-4 dark:border-slate-700/70 dark:bg-slate-950/25">
                  <p className="text-sm font-semibold mb-2">QS. {s.nama}: {a.ayahNumber}</p>
                  {a.arabicText && <p dir="rtl" className="text-right text-2xl leading-[2.2] mb-2" style={{ fontFamily: arabFont }}>{a.arabicText}</p>}
                  {a.translation && <p className="text-sm mb-2">{a.translation}</p>}
                  <AsbabBlock items={a.asbab} />
                </div>
              ))}
            </div>
          </details>
        ))}
      </div>
    </div>
  )
}
