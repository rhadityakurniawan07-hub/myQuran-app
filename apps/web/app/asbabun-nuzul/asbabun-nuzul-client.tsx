"use client"

import { useCallback, useEffect, useState } from "react"
import { BookOpen, Info, Loader2, Search } from "lucide-react"
import { parseReference } from "@/lib/tajwid"

const QUICK = [
  { ref: "1:1", label: "Al-Fatihah 1" },
  { ref: "2:18", label: "Al-Baqarah 18" },
  { ref: "2:255", label: "Ayat Kursi" },
  { ref: "3:3", label: "Ali 'Imran 3" },
  { ref: "96:1", label: "Al-'Alaq 1" },
]

const arabFont = "'Amiri', 'Scheherazade New', 'Noto Naskh Arabic', 'Traditional Arabic', serif"

type AsbabData = {
  surahNumber: number
  ayahNumber: number
  surahName: string
  arabicText: string
  asbabunNuzul: string | null
  source: string
  keyMissing?: boolean
  asbabunError?: string
  error?: string
}

export default function AsbabunNuzulClient() {
  const [reference, setReference] = useState("2:255")
  const [data, setData] = useState<AsbabData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const runSearch = useCallback(async (refInput: string) => {
    const ref = parseReference(refInput)
    if (!ref) {
      setError("Format harus surah:ayah, contoh 2:255.")
      return
    }
    setReference(ref)
    setLoading(true)
    setError(null)
    setData(null)
    try {
      const res = await fetch(`/api/asbabun-nuzul/${ref}`)
      const json = (await res.json()) as AsbabData
      if (!res.ok) {
        setError(json?.error || `Gagal memuat data (HTTP ${res.status}).`)
        return
      }
      setData(json)
    } catch {
      setError("Gagal menghubungi server. Coba lagi.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void runSearch("2:255")
  }, [runSearch])

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-emerald-900/10 bg-white/80 p-5 shadow-sm backdrop-blur sm:p-7 dark:border-emerald-400/15 dark:bg-slate-900/60">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">Pencarian Ayat</p>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">Cari asbabun nuzul per ayat</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Masukkan referensi <span className="font-medium text-slate-800 dark:text-slate-200">surah:ayat</span> untuk melihat konteks turunnya ayat.
            </p>
          </div>
          <div className="w-full lg:max-w-md">
            <label htmlFor="asbab-ref" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Referensi ayat</label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="asbab-ref"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") void runSearch(reference) }}
                  placeholder="Contoh: 2:255"
                  className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50/80 py-2 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/10 dark:border-slate-700 dark:bg-slate-950/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-emerald-400/70 dark:focus:ring-emerald-400/10"
                />
              </div>
              <button
                onClick={() => void runSearch(reference)}
                disabled={loading}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-400/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-emerald-500 dark:hover:bg-emerald-400"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                Cari
              </button>
            </div>
          </div>
        </div>

        <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-slate-800">
          <p className="mb-3 text-xs font-medium tracking-wide text-slate-500 dark:text-slate-400">Contoh cepat</p>
          <div className="flex flex-wrap gap-2.5">
            {QUICK.map((item) => {
              const active = item.ref === reference && data !== null
              return (
                <button
                  key={item.ref}
                  onClick={() => void runSearch(item.ref)}
                  title={item.ref}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                    active
                      ? "border-emerald-500 bg-emerald-600 text-white shadow-sm dark:border-emerald-400 dark:bg-emerald-500"
                      : "border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-emerald-500/40 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-200"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className={`rounded-full px-1.5 py-0.5 text-[10px] ${active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400"}`}>{item.ref}</span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-200">
          {error}
        </div>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-slate-200/70 bg-white/60 px-6 py-16 dark:border-slate-800 dark:bg-slate-900/40">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-500/30 border-t-emerald-500" />
          <p className="text-sm text-slate-600 dark:text-slate-400">Memuat asbabun nuzul...</p>
        </div>
      )}

      {!loading && data && (
        <>
          {data.keyMissing && (
            <div className="flex gap-3 rounded-2xl border border-amber-300/50 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-100">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <p className="font-medium">API key belum diatur</p>
                <p className="mt-1 text-amber-800/90 dark:text-amber-100/80">Set environment variable <code className="rounded bg-amber-200/60 px-1 py-0.5 text-xs dark:bg-amber-900/40">AHMADSANUSI_API_KEY</code> di server untuk mengambil data asbabun nuzul dari ahmadsanusi.com. Teks ayat tetap ditampilkan dari sumber Al-Qur&apos;an.</p>
              </div>
            </div>
          )}
          {data.asbabunError && !data.keyMissing && (
            <div className="rounded-2xl border border-amber-300/50 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-100">
              Data asbabun nuzul belum dapat diambil ({data.asbabunError}). Teks ayat tetap ditampilkan.
            </div>
          )}

          <section className="rounded-3xl border border-emerald-900/10 bg-white/80 p-5 shadow-sm backdrop-blur sm:p-7 dark:border-emerald-400/15 dark:bg-slate-900/60">
            <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">Identitas Ayat</p>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">{data.surahName}</h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Surah {data.surahNumber} � Ayat {data.ayahNumber}</p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/50 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">
                <BookOpen className="h-3.5 w-3.5" />
                QS. {data.surahNumber}:{data.ayahNumber}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-amber-200/70 bg-gradient-to-b from-amber-50/80 to-white px-5 py-7 sm:px-8 sm:py-9 dark:border-amber-400/15 dark:from-[#16231d] dark:to-[#0f1a1a]">
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/70 to-transparent" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent" />
              {data.arabicText ? (
                <p dir="rtl" className="text-center text-3xl leading-[2.4] text-slate-900 dark:text-slate-100 sm:text-4xl sm:leading-[2.5]" style={{ fontFamily: arabFont }}>
                  {data.arabicText}
                </p>
              ) : (
                <p className="text-center text-sm text-slate-500 dark:text-slate-400">Teks ayat tidak tersedia.</p>
              )}
            </div>
          </section>

          <section className="rounded-3xl border border-emerald-900/10 bg-white/80 p-5 shadow-sm backdrop-blur sm:p-7 dark:border-emerald-400/15 dark:bg-slate-900/60">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">Konteks Turunnya Ayat</p>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Asbabun Nuzul</h3>
              </div>
              <span className="rounded-full border border-emerald-200/70 bg-emerald-50 px-3 py-1 text-[11px] font-medium text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
                Sumber: {data.source}
              </span>
            </div>

            {data.asbabunNuzul ? (
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 dark:border-slate-700/70 dark:bg-slate-950/35">
                <p className="whitespace-pre-line text-sm leading-7 text-slate-700 dark:text-slate-200 sm:text-[15px]">{data.asbabunNuzul}</p>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 px-5 py-8 text-center dark:border-slate-700 dark:bg-slate-950/20">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  {data.keyMissing || data.asbabunError
                    ? "Data asbabun nuzul belum dapat ditampilkan."
                    : "Tidak ada riwayat asbabun nuzul khusus yang tercatat untuk ayat ini."}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {data.keyMissing || data.asbabunError
                    ? "Atur API key atau coba lagi setelah layanan tersedia."
                    : "Tidak semua ayat memiliki riwayat sebab turun yang spesifik."}
                </p>
              </div>
            )}
          </section>
        </>
      )}

      {!loading && !data && !error && (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white/60 px-6 py-12 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-400">
          Masukkan referensi ayat untuk mulai mencari.
        </div>
      )}
    </div>
  )
}
