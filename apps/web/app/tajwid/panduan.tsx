"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { TAJWID_GUIDE } from "@/lib/tajwid-guide"

const arabFont = "'Amiri', 'Scheherazade New', 'Noto Naskh Arabic', 'Traditional Arabic', serif"

export default function PanduanTajwid() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="space-y-4">
      {TAJWID_GUIDE.map((category, index) => {
        const open = openIndex === index
        return (
          <div key={category.title}>
            <button
              onClick={() => setOpenIndex(open ? null : index)}
              aria-expanded={open}
              className="w-full h-16 px-6 rounded-2xl text-white font-semibold text-left flex items-center justify-between gap-3 shadow-sm transition-all active:scale-[0.995]"
              style={{ background: "linear-gradient(90deg, #2563eb 0%, #38bdf8 100%)" }}
            >
              <span className="truncate">{category.title}</span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
              />
            </button>

            {open && (
              <div className="bg-[#f8fafc] border border-slate-200 border-t-0 rounded-b-2xl px-6 py-6 space-y-8">
                {category.rules.map((rule, ruleIndex) => (
                  <div key={rule.title}>
                    <h3 className="font-bold text-lg text-slate-900">
                      {ruleIndex + 1}. {rule.title}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-slate-700 leading-relaxed">{rule.explanation}</p>

                    {rule.letters && (
                      <>
                        <p className="mt-3 text-sm font-medium text-slate-800">{rule.lettersLabel}</p>
                        <p
                          dir="rtl"
                          className="mt-1 text-3xl text-slate-900 leading-loose break-words"
                          style={{ fontFamily: arabFont }}
                        >
                          {rule.letters}
                        </p>
                      </>
                    )}

                    {rule.examples && rule.examples.length > 0 && (
                      <>
                        <p className="mt-3 text-sm font-medium text-slate-800">{rule.exampleLabel}</p>
                        <p
                          dir="rtl"
                          className="mt-1 text-2xl text-slate-900 leading-loose break-words"
                          style={{ fontFamily: arabFont }}
                        >
                          {rule.examples.join(" - ")}
                        </p>
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
