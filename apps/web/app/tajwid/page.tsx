"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { ChevronLeft, Search, Loader2 } from "lucide-react"
import { describeTajwidClass, extractTajweedClasses, parseReference, sanitizeTajweedHtml } from "@/lib/tajwid"

const QUICK_AYAT = ["1:1", "2:255", "78:1", "2:18", "36:1"]

const arabFont = "'Amiri', 'Scheherazade New', serif"

export default function TajwidPage() {
  const [reference, setReference] = useState("1:1")
  const [verseKey, setVerseKey] = useState<string | null>(null)
  const [text, setText] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const runSearch = useCallback(async (refInput: string) => {
    const ref = parseReference(refInput)
    if (!ref) {
      setError("Format harus surah:ayah, contoh 1:1 atau 2:255.")
      return
    }
    setReference(ref)
    setLoading(true)
    setError(null)
    setVerseKey(null)
    setText(null)
    try {
      const res = await fetch(`/api/tajwid/ayah/${ref}`)
      const json = await res.json()
      if (!res.ok) {
        setError(`HTTP ${res.status}${json?.error ? ` - ${json.error}` : ""}`)
        return
      }
      setVerseKey(json.verseKey ?? ref)
      setText(typeof json.text === "string" ? json.text : "")
    } catch {
      setError("Gagal menghubungi server. Coba lagi.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void runSearch("1:1")
  }, [runSearch])

  const sanitized = useMemo(() => (text ? sanitizeTajweedHtml(text) : ""), [text])
  const rules = useMemo(() => (text ? extractTajweedClasses(text) : []), [text])

  return (
    <main className="min-h-screen bg-[#fcfbf7] text-gray-900 dark:bg-slate-950 dark:text-slate-100">
      <style>
        {`
          .tajweed-text tajweed { font-family: inherit; }
          .tajweed-text tajweed.ham_wasl { color: #94a3b8; }
          .tajweed-text tajweed.slnt { color: #64748b; }
          .tajweed-text tajweed.laam_shamsiyah { color: #f472b6; }
          .tajweed-text tajweed.laam_qamariyah { color: #c084fc; }
          .tajweed-text tajweed.madda_normal { color: #38bdf8; }
          .tajweed-text tajweed.madda_permissible { color: #818cf8; }
          .tajweed-text tajweed.madda_necessary { color: #a78bfa; }
          .tajweed-text tajweed.madda_obligatory { color: #e879f9; }
          .tajweed-text tajweed.madda_obligatory_mottasel { color: #e879f9; }
          .tajweed-text tajweed.madda_obligatory_monfasel { color: #c084fc; }
          .tajweed-text tajweed.madda_arid_lissukun { color: #2dd4bf; }
          .tajweed-text tajweed.madda_leen { color: #5eead4; }
          .tajweed-text tajweed.qalqalah { color: #f87171; }
          .tajweed-text tajweed.ikhafa { color: #fb923c; }
          .tajweed-text tajweed.ikhafa_shafawi { color: #fbbf24; }
          .tajweed-text tajweed.idgham_ghunnah { color: #4ade80; }
          .tajweed-text tajweed.idgham_wo_ghunnah { color: #2dd4bf; }
          .tajweed-text tajweed.idgham_shafawi { color: #34d399; }
          .tajweed-text tajweed.idgham_with_ghunnah { color: #4ade80; }
          .tajweed-text tajweed.idgham_without_ghunnah { color: #2dd4bf; }
          .tajweed-text tajweed.idgham_mutajanisayn { color: #a3e635; }
          .tajweed-text tajweed.idgham_mutaqaribayn { color: #86efac; }
          .tajweed-text tajweed.iqlab { color: #22d3ee; }
          .tajweed-text tajweed.ghunnah { color: #facc15; }
          .tajweed-text tajweed.meem_ghunnah { color: #fde047; }
          .tajweed-text tajweed.tafkheem { color: #f97316; }
          .tajweed-text tajweed.tarqeeq { color: #67e8f9; }
          .tajweed-text span.end {
            color: #fbbf24;
            font-size: 0.75em;
            border: 1px solid rgba(251, 191, 36, 0.4);
            border-radius: 9999px;
            padding: 0 0.35em;
            margin: 0 0.25em;
          }
        `}
      </style>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center gap-2 mb-6">
          <Link
            href="/"
            className="p-2.5 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
            aria-label="Kembali ke menu utama"
          >
            <ChevronLeft className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold">Hukum Tajwid</h1>
            <p className="text-sm text-gray-600 dark:text-slate-400">
              Analisis tajwid per ayat dengan penjelasan dalam Bahasa Indonesia
            </p>
          </div>
        </div>

        {/* Pencarian ayat */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-emerald-100 dark:border-emerald-900/20 p-5 mb-6 shadow-sm">
          <label htmlFor="ayah-ref" className="block text-sm font-semibold mb-2">
            Cari ayat (format surah:ayah)
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              id="ayah-ref"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") void runSearch(reference)
              }}
              placeholder="Contoh: 1:1 atau 2:255"
              className="flex-1 px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all"
            />
            <button
              onClick={() => void runSearch(reference)}
              disabled={loading}
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-500 transition-all active:scale-95 disabled:opacity-60"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              Cari Ayat
            </button>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {QUICK_AYAT.map((r) => (
              <button
                key={r}
                onClick={() => void runSearch(r)}
                className="px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 text-xs font-medium hover:bg-emerald-100 dark:hover:bg-emerald-900/30 transition-all"
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 text-red-700 dark:text-red-300 text-sm mb-6">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center gap-4 py-16">
            <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-sm text-gray-600 dark:text-slate-400">Memuat tajwid ayat...</p>
          </div>
        )}

        {/* Empty */}
        {!loading && text === "" && (
          <p className="text-center py-10 text-slate-500 dark:text-slate-400">Tidak ada data tajwid untuk ayat ini.</p>
        )}

        {/* Hasil */}
        {!loading && verseKey && text && (
          <div>
            <div className="bg-[#1b3d28] text-white rounded-[24px] p-6 sm:p-8 shadow-lg mb-4">
              <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-emerald-100/60 mb-3">
                Ayat {verseKey}
              </p>
              <p
                dir="rtl"
                className="tajweed-text text-right text-3xl sm:text-4xl leading-[2.4]"
                style={{ fontFamily: arabFont }}
                dangerouslySetInnerHTML={{ __html: sanitized }}
              />
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-emerald-100 dark:border-emerald-900/20 p-5 shadow-sm">
              <h2 className="font-bold mb-3">Hukum Tajwid pada Ayat Ini ({rules.length})</h2>
              {rules.length === 0 ? (
                <p className="text-sm text-gray-500 dark:text-slate-400">Tidak ada hukum tajwid khusus yang ditandai pada ayat ini.</p>
              ) : (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {rules.map((cls) => {
                    const info = describeTajwidClass(cls)
                    return (
                      <li
                        key={cls}
                        className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-900/30"
                      >
                        <p className="text-sm font-bold text-emerald-800 dark:text-emerald-300">{info.name}</p>
                        <p className="text-[11px] text-emerald-700/70 dark:text-emerald-400/70 mb-1">{cls}</p>
                        <p className="text-sm text-gray-700 dark:text-slate-300">{info.description}</p>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>

            <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-3">Sumber data: Quran.com API v4 / Quran Foundation</p>
          </div>
        )}
      </section>
    </main>
  )
}
