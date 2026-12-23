"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import { ChevronLeft, Search, Loader2, BookOpenCheck } from "lucide-react"
import {
  groupRules,
  mapAyahResponse,
  mapRuleResponse,
  parseReference,
  type AyahTajwid,
  type RuleInfo,
} from "@/lib/tajwid"

const QUICK_AYAT = ["1:1", "2:255", "78:1", "2:18", "36:1"]
const QUICK_RULES = ["noon_ghunnah", "tafkheem", "laam_shamsiyah", "madd_normal", "ikhafa_noon", "idgham_ghunnah_tanween"]

const arabFont = "'Amiri', 'Scheherazade New', serif"

export default function TajwidPage() {
  // Pencarian ayat
  const [reference, setReference] = useState("1:1")
  const [ayat, setAyat] = useState<AyahTajwid | null>(null)
  const [ayahLoading, setAyahLoading] = useState(false)
  const [ayahError, setAyahError] = useState<string | null>(null)

  // Penjelasan hukum per kata (di-cache per rule key)
  const [selectedRule, setSelectedRule] = useState<string | null>(null)
  const [ruleCache, setRuleCache] = useState<Record<string, RuleInfo>>({})
  const [ruleLoading, setRuleLoading] = useState(false)
  const [ruleDetailError, setRuleDetailError] = useState<string | null>(null)

  // Pencarian hukum berdasarkan rule_key
  const [ruleQuery, setRuleQuery] = useState("")
  const [ruleResult, setRuleResult] = useState<RuleInfo | null>(null)
  const [searchRuleLoading, setSearchRuleLoading] = useState(false)
  const [searchRuleError, setSearchRuleError] = useState<string | null>(null)

  const runAyahSearch = useCallback(async (refInput: string) => {
    const ref = parseReference(refInput)
    if (!ref) {
      setAyahError("Format harus surah:ayah, contoh 1:1 atau 2:255.")
      return
    }
    setReference(ref)
    setAyahLoading(true)
    setAyahError(null)
    setAyat(null)
    setSelectedRule(null)
    try {
      const res = await fetch(`/api/tajwid/ayah/${ref}`)
      const json = await res.json()
      if (!res.ok) {
        setAyahError(`HTTP ${res.status}${json?.error ? ` - ${json.error}` : ""}`)
        return
      }
      setAyat(mapAyahResponse(json))
    } catch {
      setAyahError("Gagal menghubungi server. Coba lagi.")
    } finally {
      setAyahLoading(false)
    }
  }, [])

  useEffect(() => {
    void runAyahSearch("1:1")
  }, [runAyahSearch])

  const openRule = async (key: string) => {
    if (selectedRule === key) {
      setSelectedRule(null)
      return
    }
    setSelectedRule(key)
    setRuleDetailError(null)
    if (ruleCache[key]) return
    setRuleLoading(true)
    try {
      const res = await fetch(`/api/tajwid/rules/${encodeURIComponent(key)}`)
      const json = await res.json()
      if (!res.ok) {
        setRuleDetailError(`HTTP ${res.status}${json?.data ? ` - ${String(json.data)}` : ""}`)
        return
      }
      const info = mapRuleResponse(json)
      if (!info) setRuleDetailError("Respons API tidak berisi data aturan.")
      else setRuleCache((prev) => ({ ...prev, [key]: info }))
    } catch {
      setRuleDetailError("Gagal menghubungi server. Coba lagi.")
    } finally {
      setRuleLoading(false)
    }
  }

  const searchRule = async (keyInput?: string) => {
    const key = (keyInput ?? ruleQuery).trim().toLowerCase()
    if (!key) return
    setRuleQuery(key)
    setSearchRuleLoading(true)
    setSearchRuleError(null)
    setRuleResult(null)
    try {
      const res = await fetch(`/api/tajwid/rules/${encodeURIComponent(key)}`)
      const json = await res.json()
      if (!res.ok) {
        setSearchRuleError(`HTTP ${res.status}${json?.data ? ` - ${String(json.data)}` : ""}`)
        return
      }
      const info = mapRuleResponse(json)
      if (!info) setSearchRuleError("Respons API tidak berisi data aturan.")
      else setRuleResult(info)
    } catch {
      setSearchRuleError("Gagal menghubungi server. Coba lagi.")
    } finally {
      setSearchRuleLoading(false)
    }
  }

  const selectedInfo = selectedRule ? ruleCache[selectedRule] : null

  return (
    <main className="min-h-screen bg-[#fcfbf7] text-gray-900 dark:bg-slate-950 dark:text-slate-100">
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
              Analisis tajwid per ayat dan penjelasan hukum dalam Bahasa Indonesia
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
                if (e.key === "Enter") void runAyahSearch(reference)
              }}
              placeholder="Contoh: 1:1 atau 2:255"
              className="flex-1 px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all"
            />
            <button
              onClick={() => void runAyahSearch(reference)}
              disabled={ayahLoading}
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-500 transition-all active:scale-95 disabled:opacity-60"
            >
              {ayahLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              Cari Ayat
            </button>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {QUICK_AYAT.map((r) => (
              <button
                key={r}
                onClick={() => void runAyahSearch(r)}
                className="px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 text-xs font-medium hover:bg-emerald-100 dark:hover:bg-emerald-900/30 transition-all"
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Hasil tajwid ayat */}
        {ayahError && (
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 text-red-700 dark:text-red-300 text-sm mb-6">
            {ayahError}
          </div>
        )}

        {ayat && ayat.words.length === 0 && (
          <p className="text-center py-10 text-slate-500 dark:text-slate-400">Tidak ada kata untuk ayat ini.</p>
        )}

        {ayat && ayat.words.length > 0 && (
          <div className="mb-6">
            <h2 className="font-bold mb-3">
              Surah {ayat.surahNumber} • Ayat {ayat.ayahNumber}
            </h2>
            <div className="grid grid-cols-1 gap-3">
              {ayat.words.map((w) => (
                <div
                  key={w.location}
                  className="bg-white dark:bg-slate-800 rounded-2xl border border-amber-50 dark:border-amber-900/10 p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[11px] text-gray-400 dark:text-gray-500 font-medium">Kata {w.position}</span>
                    <p dir="rtl" className="text-3xl leading-[2] text-gray-900 dark:text-slate-100" style={{ fontFamily: arabFont }}>
                      {w.text}
                    </p>
                  </div>
                  {groupRules(w.rules).length > 0 ? (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {groupRules(w.rules).map((g) => (
                        <button
                          key={g.cls}
                          onClick={() => void openRule(g.cls)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all ${
                            selectedRule === g.cls
                              ? "bg-emerald-600 text-white"
                              : "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/30"
                          }`}
                        >
                          {g.cls}
                          {g.count > 1 ? ` ×${g.count}` : ""}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">Tidak ada hukum tajwid khusus.</p>
                  )}
                </div>
              ))}
            </div>

            {/* Panel penjelasan hukum terpilih */}
            {selectedRule && (
              <div className="mt-4 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-900/30">
                <p className="text-sm font-bold text-emerald-800 dark:text-emerald-300">{selectedRule}</p>
                {ruleLoading && !selectedInfo && (
                  <p className="flex items-center gap-2 text-sm text-gray-600 dark:text-slate-400 mt-1">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> Memuat penjelasan...
                  </p>
                )}
                {ruleDetailError && !selectedInfo && (
                  <p className="text-sm text-red-600 dark:text-red-400 mt-1">{ruleDetailError}</p>
                )}
                {selectedInfo && (
                  <>
                    <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">{selectedInfo.name}</p>
                    <p className="text-sm text-gray-700 dark:text-slate-300 mt-1">{selectedInfo.description}</p>
                  </>
                )}
              </div>
            )}

            <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-3">Sumber: API qurani.ai (qurani.ai/gw/qh)</p>
          </div>
        )}

        {/* Pencarian hukum berdasarkan rule_key */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-emerald-100 dark:border-emerald-900/20 p-5 shadow-sm">
          <label htmlFor="rule-key" className="block text-sm font-semibold mb-2">
            Cari hukum tajwid (rule key)
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              id="rule-key"
              value={ruleQuery}
              onChange={(e) => setRuleQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") void searchRule()
              }}
              placeholder="Contoh: noon_ghunnah"
              className="flex-1 px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all"
            />
            <button
              onClick={() => void searchRule()}
              disabled={searchRuleLoading}
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-500 transition-all active:scale-95 disabled:opacity-60"
            >
              {searchRuleLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <BookOpenCheck className="w-4 h-4" />}
              Cari Hukum
            </button>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {QUICK_RULES.map((k) => (
              <button
                key={k}
                onClick={() => void searchRule(k)}
                className="px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 text-xs font-medium hover:bg-emerald-100 dark:hover:bg-emerald-900/30 transition-all"
              >
                {k}
              </button>
            ))}
          </div>

          {searchRuleError && (
            <div className="mt-4 p-3 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 text-red-700 dark:text-red-300 text-sm">
              {searchRuleError}
            </div>
          )}

          {ruleResult && (
            <div className="mt-4 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-900/30">
              <p className="text-sm font-bold text-emerald-800 dark:text-emerald-300">{ruleResult.name}</p>
              <p className="text-[11px] text-emerald-700/70 dark:text-emerald-400/70 mb-1">{ruleResult.ruleKey}</p>
              <p className="text-sm text-gray-700 dark:text-slate-300">{ruleResult.description}</p>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
