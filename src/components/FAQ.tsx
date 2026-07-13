/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Plus, Minus, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { TranslationSchema } from "../types";
import { Language } from "../translations";

interface FAQProps {
  lang: Language;
  t: TranslationSchema;
}

export default function FAQ({ lang, t }: FAQProps) {
  // Store expanded FAQ indices (null if none, otherwise number index)
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-[#0F172A] border-t border-slate-800/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Head */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
            <span>{lang === "en" ? "Common Queries" : "إجابات لاستفساراتك"}</span>
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight mb-4">
            {t.faq.title}
          </h2>
          <p className="font-sans text-slate-300 text-base sm:text-lg leading-relaxed">
            {t.faq.subtitle}
          </p>
        </div>

        {/* 15 Accordion FAQ Items */}
        <div className="max-w-4xl mx-auto space-y-4">
          {t.faq.items.map((faq, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <div
                key={index}
                className="bg-slate-900/80 border border-slate-800/80 rounded-2xl overflow-hidden hover:border-slate-750 hover:shadow-2xl hover:shadow-slate-950/60 transition-all duration-300"
                id={`faq-item-${index}`}
              >
                {/* Header click bar */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left rtl:text-right px-6 py-5 flex justify-between items-center space-x-4 rtl:space-x-reverse cursor-pointer select-none"
                  id={`faq-toggle-btn-${index}`}
                >
                  <div className="flex items-center space-x-3.5 rtl:space-x-reverse">
                    <HelpCircle className={`w-5 h-5 shrink-0 transition-colors ${isExpanded ? "text-emerald-400" : "text-slate-500"}`} />
                    <span className={`font-sans font-bold text-sm sm:text-base leading-snug transition-colors ${isExpanded ? "text-emerald-400" : "text-white"}`}>
                      {faq.q}
                    </span>
                  </div>
                  
                  {/* Indicator icon */}
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors shrink-0 ${isExpanded ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-slate-850 text-slate-400 border-slate-750"}`}>
                    {isExpanded ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </div>
                </button>

                {/* Expanded Answer body */}
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isExpanded ? "max-h-[500px] border-t border-slate-850 opacity-100 p-6 bg-slate-950/30" : "max-h-0 opacity-0 pointer-events-none"
                  } overflow-hidden`}
                >
                  <p className="font-sans text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
