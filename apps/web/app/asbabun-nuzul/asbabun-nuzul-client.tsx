"use client"

import { useCallback, useEffect, useState } from "react"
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
  const [selected, setSelected] = useState(2)
  const [surahData, setSurahData] = useState<SurahPayload | null>(null)
  const [surahLoading, setSurahLoading] = useState(false)
  const [surahError, setSurahError] = useState<string | null>(null)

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

  const loadSurah = useCallback(async (id: number) => {
    setSelected(id)
    setSurahLoading(true)
    setSurahError(null)
    setSurahData(null)
    try {
      const res = await fetch(`/api/asbabun-nuzul/surah/${id}`)
      const json = (await res.json()) as SurahPayload
      if (!res.ok) { setSurahError((json as { error?: string }).error || "Gagal memuat data surah."); return }
      setSurahData(json)
    } catch {
      setSurahError("Gagal menghubungi server. Coba lagi.")
    } finally {
      setSurahLoading(false)
    }
  }, [])

  useEffect(() => { void loadSurah(2) }, [loadSurah])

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

  const surahName = surahs.find((s) => s.nomor === selected)?.nama || surahData?.surahName || `Surah ${selected}`

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-emerald-900/10 bg-white/80 p-5 shadow-sm backdrop-blur sm:p-7 dark:border-emerald-400/15 dark:bg-slate-900/60">
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">Pilih Surah</p>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">Asbabun nuzul per surah</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">Pilih surah untuk menampilkan ayat-ayat yang memiliki riwayat asbabun nuzul atau konteks sebab turunnya dari tafsir.</p>
            <div className="relative mt-4">
              <label htmlFor="surah-select" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Surah</label>
              <div className="relative">
                <select
                  id="surah-select"
                  value={selected}
                  onChange={(e) => void loadSurah(Number(e.target.value))}
                  disabled={surahsLoading}
                  className="h-12 w-full appearance-none rounded-2xl border border-slate-200 bg-slate-50/80 px-4 pr-10 text-sm text-slate-900 outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/10 dark:border-slate-700 dark:bg-slate-950/60 dark:text-white"
                >
                  {surahs.length === 0 && <option value={selected}>Memuat daftar surah...</option>}
                  {surahs.map((s) => (
                    <option key={s.nomor} value={s.nomor}>{s.nomor}. {s.nama}{s.jumlahAyat ? ` (${s.jumlahAyat} ayat)` : ""}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">Cari Ayat</p>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Cek satu ayat langsung</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">Masukkan referensi <span className="font-medium text-slate-800 dark:text-slate-200">surah:ayat</span> untuk memeriksa asbabun nuzul atau konteks turunnya ayat.</p>
            <div className="mt-4">
              <label htmlFor="asbab-ref" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Referensi ayat</label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="asbab-ref"
                    value={refInput}
                    onChange={(e) => setRefInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") void searchAyah(refInput) }}
                    placeholder="Contoh: 2:187"
                    className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50/80 py-2 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/10 dark:border-slate-700 dark:bg-slate-950/60 dark:text-white dark:placeholder:text-slate-500"
                  />
                </div>
                <button onClick={() => void searchAyah(refInput)} disabled={ayahLoading} className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-emerald-500 dark:hover:bg-emerald-400">
                  {ayahLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                  Cari
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {ayahError && <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-200">{ayahError}</div>}
      {ayahLoading && (
        <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-slate-200/70 bg-white/60 px-6 py-12 dark:border-slate-800 dark:bg-slate-900/40">
          <div className="h-9 w-9 animate-spin rounded-full border-4 border-emerald-500/30 border-t-emerald-500" />
          <p className="text-sm text-slate-600 dark:text-slate-400">Memeriksa ayat...</p>
        </div>
      )}
      {ayahData && !ayahLoading && (
        <section className="rounded-3xl border border-emerald-900/10 bg-white/80 p-5 shadow-sm backdrop-blur sm:p-7 dark:border-emerald-400/15 dark:bg-slate-900/60">
          <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">Hasil Pencarian Ayat</p>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{ayahData.surahName} � Ayat {ayahData.ayahNumber}</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">QS. {ayahData.surahNumber}:{ayahData.ayahNumber}</p>
            </div>
            <span className="rounded-full border border-emerald-200/70 bg-emerald-50 px-3 py-1 text-[11px] font-medium text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">Sumber: {ayahData.source}</span>
          </div>
          {ayahData.keyMissing && (
            <div className="mb-4 flex gap-3 rounded-2xl border border-amber-300/50 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-100">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              <p><span className="font-medium">API key belum diatur.</span> Set <code className="rounded bg-amber-200/60 px-1 py-0.5 text-xs dark:bg-amber-900/40">AHMADSANUSI_API_KEY</code> di server untuk mengambil data asbabun nuzul.</p>
            </div>
          )}
          {ayahData.arabicText && (
            <div className="relative mb-5 overflow-hidden rounded-3xl border border-amber-200/70 bg-gradient-to-b from-amber-50/80 to-white px-5 py-7 dark:border-amber-400/15 dark:from-[#16231d] dark:to-[#0f1a1a]">
              <p dir="rtl" className="text-center text-3xl leading-[2.4] text-slate-900 dark:text-slate-100 sm:text-4xl" style={{ fontFamily: arabFont }}>{ayahData.arabicText}</p>
            </div>
          )}
          {ayahData.translation && <p className="mb-5 text-sm leading-7 text-slate-600 dark:text-slate-300"><span className="font-semibold text-slate-800 dark:text-slate-100">Terjemah: </span>{ayahData.translation}</p>}
          {ayahData.asbab.length > 0 ? (
            <AsbabBlock items={ayahData.asbab} />
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 px-5 py-6 dark:border-slate-700 dark:bg-slate-950/20">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{ayahData.keyMissing || ayahData.error ? "Data asbabun nuzul belum dapat ditampilkan." : "Tidak ditemukan riwayat asbabun nuzul khusus pada ayat ini di data Ahmad Sanusi (termasuk penelusuran field tafsir)."}</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{ayahData.keyMissing ? "Atur API key lalu coba lagi." : ayahData.error ? `Catatan: ${ayahData.error}` : "Tidak semua ayat memiliki riwayat sebab turun. Lihat ayat yang memiliki konteks asbabun nuzul di surah ini pada bagian bawah."}</p>
              {!ayahData.keyMissing && !ayahData.error && surahData?.surahNumber === ayahData.surahNumber && surahData.ayats.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="mr-1 text-xs text-slate-500 dark:text-slate-400">Ayat dengan konteks di surah ini:</span>
                  {surahData.ayats.slice(0, 24).map((a) => (
                    <button key={a.ayahNumber} onClick={() => void searchAyah(`${ayahData.surahNumber}:${a.ayahNumber}`)} className="rounded-full border border-emerald-200 bg-white px-2.5 py-1 text-[11px] font-medium text-emerald-700 hover:bg-emerald-50 dark:border-emerald-500/20 dark:bg-slate-800 dark:text-emerald-300 dark:hover:bg-emerald-500/10">
                      {ayahData.surahNumber}:{a.ayahNumber}
                    </button>
                  ))}
                </div>
              )}
              {!ayahData.keyMissing && !ayahData.error && surahData?.surahNumber !== ayahData.surahNumber && (
                <button onClick={() => { void loadSurah(ayahData.surahNumber) }} className="mt-3 text-xs font-medium text-emerald-700 underline decoration-emerald-300 underline-offset-2 dark:text-emerald-300">
                  Muat daftar ayat bersumber asbabun nuzul untuk {ayahData.surahName}
                </button>
              )}
            </div>
          )}
        </section>
      )}

      <section className="rounded-3xl border border-emerald-900/10 bg-white/80 p-5 shadow-sm backdrop-blur sm:p-7 dark:border-emerald-400/15 dark:bg-slate-900/60">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">Daftar Per Surah</p>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">{surahName}</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {surahLoading ? "Memuat ayat..." : surahData ? `${surahData.ayats.length} ayat dengan asbabun nuzul/konteks turunnya ditemukan` : "Pilih surah untuk melihat data."}
            </p>
          </div>
          {surahData && <span className="rounded-full border border-emerald-200/70 bg-emerald-50 px-3 py-1 text-[11px] font-medium text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">Sumber: {surahData.source}</span>}
        </div>

        {surahError && <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-200">{surahError}</div>}

        {surahLoading && (
          <div className="flex flex-col items-center justify-center gap-4 py-14">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-500/30 border-t-emerald-500" />
            <p className="text-sm text-slate-600 dark:text-slate-400">Memuat asbabun nuzul surah {surahName}...</p>
            <p className="text-xs text-slate-400 dark:text-slate-500">Memeriksa ayat yang memiliki riwayat sebab turun.</p>
          </div>
        )}

        {!surahLoading && surahData?.keyMissing && (
          <div className="flex gap-3 rounded-2xl border border-amber-300/50 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-100">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <p><span className="font-medium">API key belum diatur.</span> Set <code className="rounded bg-amber-200/60 px-1 py-0.5 text-xs dark:bg-amber-900/40">AHMADSANUSI_API_KEY</code> di server untuk memuat data asbabun nuzul.</p>
          </div>
        )}

        {!surahLoading && surahData && !surahData.keyMissing && surahData.ayats.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 px-5 py-10 text-center dark:border-slate-700 dark:bg-slate-950/20">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Belum ada ayat dengan riwayat asbabun nuzul yang tercatat pada surah ini.</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Coba surah lain seperti Al-Baqarah (2), Ali &apos;Imran (3), An-Nisa (4), atau Al-Ma&apos;idah (5). Anda juga bisa cek ayat tertentu lewat pencarian di atas.</p>
          </div>
        )}

        {!surahLoading && surahData && surahData.ayats.length > 0 && (
          <div className="grid grid-cols-1 gap-4">
            {surahData.ayats.map((a) => (
              <details key={a.ayahNumber} className="group rounded-2xl border border-slate-200/80 bg-slate-50/40 dark:border-slate-700/70 dark:bg-slate-950/25">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-3 p-4 sm:p-5">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-full bg-emerald-600 px-2 text-sm font-semibold text-white dark:bg-emerald-500">{a.ayahNumber}</span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">QS. {surahData.surahName}: {a.ayahNumber}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Surah {surahData.surahNumber} � Ayat {a.ayahNumber}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="rounded-full border border-amber-300/50 bg-amber-50 px-2.5 py-1 text-[10px] font-medium text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">Asbabun Nuzul</span>
                    <ChevronDown className="w-4 h-4 shrink-0 text-gray-400 transition-transform group-open:rotate-180" />
                  </div>
                </summary>
                <div className="px-4 pb-4 sm:px-5 sm:pb-5">
                  {a.arabicText && (
                    <div className="mb-4 rounded-2xl border border-amber-200/60 bg-gradient-to-b from-amber-50/70 to-white px-4 py-5 dark:border-amber-400/10 dark:from-[#16231d] dark:to-[#101a1a]">
                      <p dir="rtl" className="text-right text-2xl leading-[2.2] text-slate-900 dark:text-slate-100 sm:text-3xl" style={{ fontFamily: arabFont }}>{a.arabicText}</p>
                    </div>
                  )}
                  {a.translation && <p className="mb-4 text-sm leading-7 text-slate-600 dark:text-slate-300"><span className="font-semibold text-slate-800 dark:text-slate-100">Terjemah: </span>{a.translation}</p>}
                  <AsbabBlock items={a.asbab} />
                </div>
              </details>
            ))}
          </div>
        )}
      </section>

      <p className="text-center text-[11px] text-slate-400 dark:text-slate-500">Sumber data: API Ahmad Sanusi (ahmadsanusi.com) � teks ayat/terjemah: Quran.com</p>
    </div>
  )
}
