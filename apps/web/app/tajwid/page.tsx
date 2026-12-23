"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { ChevronLeft, Search, Loader2 } from "lucide-react"
import {
  describeTajwidClass,
  extractTajweedClasses,
  extractTajweedExamples,
  parseReference,
  sanitizeTajweedHtml,
} from "@/lib/tajwid"

const QUICK_AYAT = ["1:1", "2:255", "78:1", "2:18", "36:1"]

const arabFont = "'Amiri', 'Scheherazade New', 'Noto Naskh Arabic', 'Traditional Arabic', serif"

export default function TajwidPage() {
  const [reference, setReference] = useState("1:1")
  const [verseKey, setVerseKey] = useState<string | null>(null)
  const [text, setText] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hoverRule, setHoverRule] = useState<string | null>(null)
  const [pinnedRule, setPinnedRule] = useState<string | null>(null)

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
    setHoverRule(null)
    setPinnedRule(null)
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
  const examples = useMemo(() => (text ? extractTajweedExamples(text) : {}), [text])

  const activeRule = hoverRule ?? pinnedRule

  return (
    <main className="min-h-screen bg-[#fcfbf7] text-gray-900 dark:bg-slate-950 dark:text-slate-100">
      <style>
        {`
          .tajweed-text {
            overflow-wrap: anywhere;
          }
          .tajweed-text tajweed {
            font-family: inherit;
            border-radius: 4px;
            transition: opacity 0.2s ease, outline-color 0.2s ease, background-color 0.2s ease;
          }
          .tajweed-text tajweed.ham_wasl { color: #a5b4fc; }
          .tajweed-text tajweed.slnt { color: #cbd5e1; }
          .tajweed-text tajweed.laam_shamsiyah { color: #f9a8d4; }
          .tajweed-text tajweed.laam_qamariyah { color: #d8b4fe; }
          .tajweed-text tajweed.madda_normal { color: #7dd3fc; }
          .tajweed-text tajweed.madda_permissible { color: #93c5fd; }
          .tajweed-text tajweed.madda_necessary { color: #c4b5fd; }
          .tajweed-text tajweed.madda_obligatory { color: #f0abfc; }
          .tajweed-text tajweed.madda_obligatory_mottasel { color: #f0abfc; }
          .tajweed-text tajweed.madda_obligatory_monfasel { color: #d8b4fe; }
          .tajweed-text tajweed.madda_arid_lissukun { color: #5eead4; }
          .tajweed-text tajweed.madda_leen { color: #99f6e4; }
          .tajweed-text tajweed.qalaqah { color: #fca5a5; }
          .tajweed-text tajweed.ikhafa { color: #fdba74; }
          .tajweed-text tajweed.ikhafa_shafawi { color: #fcd34d; }
          .tajweed-text tajweed.idgham_ghunnah { color: #86efac; }
          .tajweed-text tajweed.idgham_wo_ghunnah { color: #5eead4; }
          .tajweed-text tajweed.idgham_shafawi { color: #6ee7b7; }
          .tajweed-text tajweed.idgham_with_ghunnah { color: #86efac; }
          .tajweed-text tajweed.idgham_without_ghunnah { color: #5eead4; }
          .tajweed-text tajweed.idgham_mutajanisayn { color: #bef264; }
          .tajweed-text tajweed.idgham_mutaqaribayn { color: #a7f3d0; }
          .tajweed-text tajweed.iqlab { color: #67e8f9; }
          .tajweed-text tajweed.ghunnah { color: #fde047; }
          .tajweed-text tajweed.meem_ghunnah { color: #facc15; }
          .tajweed-text tajweed.tafkheem { color: #fb923c; }
          .tajweed-text tajweed.tarqeeq { color: #a5f3fc; }
          .tajweed-text span.end {
            color: #fbbf24;
            font-size: 0.7em;
            border: 1px solid rgba(251, 191, 36, 0.4);
            border-radius: 9999px;
            padding: 0 0.4em;
            margin: 0 0.3em;
            white-space: nowrap;
          }
          .tajweed-text.dim-others tajweed { opacity: 0.25; }
          ${
            activeRule
              ? `.tajweed-text.dim-others tajweed.${activeRule} {
                  opacity: 1;
                  outline: 2px solid currentColor;
                  outline-offset: 2px;
                  background-color: rgba(255, 255, 255, 0.1);
                }`
              : ""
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
              className="flex-1 h-11 px-4 rounded-xl bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition-all"
            />
            <button
              onClick={() => void runSearch(reference)}
              disabled={loading}
              className="flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-800 transition-all active:scale-95 disabled:opacity-60"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              Cari Ayat
            </button>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {QUICK_AYAT.map((r) => {
              const active = r === verseKey
              return (
                <button
                  key={r}
                  onClick={() => void runSearch(r)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    active
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/30"
                  }`}
                >
                  {r}
                </button>
              )
            })}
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
            <div className="bg-slate-800/80 border border-teal-500/30 rounded-[24px] p-6 sm:p-8 shadow-lg mb-4">
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-semibold tracking-wide">
                  Ayat {verseKey}
                </span>
                <span className="text-[11px] text-slate-400">Quran.com API v4</span>
              </div>
              <p
                dir="rtl"
                className={`tajweed-text text-right text-3xl sm:text-4xl leading-[2.6] text-slate-100 break-words ${activeRule ? "dim-others" : ""}`}
                style={{ fontFamily: arabFont }}
                dangerouslySetInnerHTML={{ __html: sanitized }}
              />
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-emerald-100 dark:border-emerald-900/20 p-5 shadow-sm">
              <h2 className="font-bold mb-1">Hukum Tajwid pada Ayat Ini ({rules.length})</h2>
              <p className="text-xs text-gray-500 dark:text-slate-400 mb-4">
                Arahkan kursor atau klik kartu hukum untuk menyorot bagian terkait pada ayat.
              </p>
              {rules.length === 0 ? (
                <p className="text-sm text-gray-500 dark:text-slate-400">
                  Tidak ada hukum tajwid khusus yang ditandai pada ayat ini.
                </p>
              ) : (
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {rules.map((cls) => {
                    const info = describeTajwidClass(cls)
                    const example = examples[cls]
                    const active = activeRule === cls
                    const pinned = pinnedRule === cls
                    return (
                      <li
                        key={cls}
                        onMouseEnter={() => setHoverRule(cls)}
                        onMouseLeave={() => setHoverRule(null)}
                        onClick={() => setPinnedRule((p) => (p === cls ? null : cls))}
                        className={`h-full p-4 rounded-xl border cursor-pointer transition-all ${
                          active
                            ? "bg-teal-500/15 border-teal-400/60 ring-1 ring-teal-400/40"
                            : "bg-slate-800/60 border-slate-700 hover:border-teal-500/40 hover:bg-slate-800"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <p className="text-sm font-bold text-slate-100">{info.name}</p>
                          <code className="px-2 py-0.5 rounded-full text-[10px] bg-slate-700/80 text-teal-300 whitespace-nowrap">
                            {cls}
                          </code>
                        </div>
                        <p className="text-sm text-slate-300 leading-relaxed">{info.description}</p>
                        {example && (
                          <p dir="rtl" className="mt-2 text-right text-2xl text-slate-100" style={{ fontFamily: arabFont }}>
                            {example}
                          </p>
                        )}
                        {pinned && (
                          <p className="mt-2 text-[10px] uppercase tracking-widest text-teal-300">Disorot</p>
                        )}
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
