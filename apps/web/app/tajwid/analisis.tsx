"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { Search, Loader2 } from "lucide-react"
import {
  describeRule,
  groupRules,
  mapAyahResponse,
  mapRulesResponse,
  parseReference,
  type AyahTajwid,
  type RuleInfo,
} from "@/lib/tajwid"

const QUICK_AYAT = [
  { ref: "1:1", label: "Al-Fatihah 1" },
  { ref: "2:255", label: "Ayat Kursi" },
  { ref: "78:1", label: "An-Naba' 1" },
  { ref: "2:18", label: "Al-Baqarah 18" },
  { ref: "36:1", label: "Yasin 1" },
]

const arabFont = "'Amiri', 'Scheherazade New', 'Noto Naskh Arabic', 'Traditional Arabic', serif"

export default function AnalisisTajwid() {
  const [reference, setReference] = useState("1:1")
  const [ayat, setAyat] = useState<AyahTajwid | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [rulesMap, setRulesMap] = useState<Record<string, RuleInfo>>({})
  const [activeRule, setActiveRule] = useState<string | null>(null)

  useEffect(() => {
    fetch("/api/tajwid/rules")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json) setRulesMap(mapRulesResponse(json))
      })
      .catch(() => {})
  }, [])

  const runSearch = useCallback(async (refInput: string) => {
    const ref = parseReference(refInput)
    if (!ref) {
      setError("Format harus surah:ayah, contoh 1:1 atau 2:255.")
      return
    }
    setReference(ref)
    setLoading(true)
    setError(null)
    setAyat(null)
    setActiveRule(null)
    try {
      const res = await fetch(`/api/tajwid/ayah/${ref}`)
      const json = await res.json()
      if (!res.ok) {
        setError(`HTTP ${res.status}${json?.error ? ` - ${json.error}` : ""}`)
        return
      }
      setAyat(mapAyahResponse(json))
    } catch {
      setError("Gagal menghubungi server. Coba lagi.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void runSearch("1:1")
  }, [runSearch])

  // Hukum unik pada ayat + contoh potongan hurufnya
  const uniqueRules = useMemo(() => {
    if (!ayat) return []
    const spans = new Map<string, string[]>()
    for (const w of ayat.words) {
      for (const r of w.rules) {
        const arr = spans.get(r.cls) ?? []
        if (r.span && arr.length < 3 && !arr.includes(r.span)) arr.push(r.span)
        spans.set(r.cls, arr)
      }
    }
    return [...spans.entries()].map(([cls, s]) => ({ cls, example: s.join(" ") }))
  }, [ayat])

  const hasRules = ayat ? ayat.words.some((w) => w.rules.length > 0) : false

  return (
    <div>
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
          {QUICK_AYAT.map((item) => {
            const active = item.ref === reference && ayat !== null
            return (
              <button
                key={item.ref}
                onClick={() => void runSearch(item.ref)}
                title={item.ref}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  active
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/30"
                }`}
              >
                {item.label}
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
      {!loading && ayat && ayat.words.length === 0 && (
        <p className="text-center py-10 text-slate-500 dark:text-slate-400">Tidak ada data tajwid untuk ayat ini.</p>
      )}

      {/* Hasil */}
      {!loading && ayat && ayat.words.length > 0 && (
        <div>
          <h2 className="font-bold mb-3">
            Surah {ayat.surahNumber} • Ayat {ayat.ayahNumber}
          </h2>

          <div className="grid grid-cols-1 gap-3 mb-4">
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
                {w.rules.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {groupRules(w.rules).map((g) => {
                      const active = activeRule === g.cls
                      return (
                        <button
                          key={g.cls}
                          onClick={() => setActiveRule(active ? null : g.cls)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all ${
                            active
                              ? "bg-emerald-600 text-white ring-2 ring-emerald-300"
                              : "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/30"
                          } ${activeRule && !active ? "opacity-40" : ""}`}
                        >
                          {g.cls}
                          {g.count > 1 ? ` ×${g.count}` : ""}
                        </button>
                      )
                    })}
                  </div>
                ) : (
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">Tidak ada hukum tajwid khusus.</p>
                )}
              </div>
            ))}
          </div>

          {/* Daftar hukum pada ayat ini */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-emerald-100 dark:border-emerald-900/20 p-5 shadow-sm">
            <h3 className="font-bold mb-1">Hukum Tajwid pada Ayat Ini ({uniqueRules.length})</h3>
            <p className="text-xs text-gray-500 dark:text-slate-400 mb-4">
              Klik kartu hukum untuk menyorot badge terkait pada kata-kata di atas.
            </p>
            {!hasRules ? (
              <p className="text-sm text-gray-500 dark:text-slate-400">Tidak ada hukum tajwid khusus yang ditandai pada ayat ini.</p>
            ) : (
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {uniqueRules.map(({ cls, example }) => {
                  const info = describeRule(cls, rulesMap)
                  const active = activeRule === cls
                  return (
                    <li
                      key={cls}
                      onClick={() => setActiveRule(active ? null : cls)}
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
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-3">Sumber data: API qurani.ai (qurani.ai/gw/qh)</p>
        </div>
      )}
    </div>
  )
}
