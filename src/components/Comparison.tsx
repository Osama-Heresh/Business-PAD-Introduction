/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Search, FileText, UserPlus, FolderOpen, CheckCircle, Users, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";
import { TranslationSchema } from "../types";
import { Language } from "../translations";

interface ComparisonProps {
  lang: Language;
  t: TranslationSchema;
}

export default function Comparison({ lang, t }: ComparisonProps) {
  // Lucide icon mapping helper
  const getIcon = (name: string) => {
    switch (name) {
      case "Search":
        return <Search className="w-5 h-5 text-red-500" />;
      case "FileText":
        return <FileText className="w-5 h-5 text-amber-500" />;
      case "UserPlus":
        return <UserPlus className="w-5 h-5 text-indigo-500" />;
      case "FolderOpen":
        return <FolderOpen className="w-5 h-5 text-orange-500" />;
      case "CheckCircle":
        return <CheckCircle className="w-5 h-5 text-emerald-500" />;
      case "Users":
        return <Users className="w-5 h-5 text-cyan-500" />;
      default:
        return <HelpCircle className="w-5 h-5 text-slate-400" />;
    }
  };

  return (
    <section id="benefits" className="py-20 bg-[#0F172A] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Head */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
            <span>{lang === "en" ? "Before vs After" : "المقارنة والأثر"}</span>
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight mb-4">
            {t.comparison.title}
          </h2>
          <p className="font-sans text-slate-300 text-base sm:text-lg leading-relaxed">
            {t.comparison.subtitle}
          </p>
        </div>

        {/* Comparison Dashboard Grid */}
        <div className="max-w-5xl mx-auto">
          {/* Header row */}
          <div className="grid grid-cols-12 gap-4 mb-6 px-6 text-sm font-bold uppercase tracking-wider text-slate-400 select-none">
            <div className="col-span-12 md:col-span-5 text-left rtl:text-right">
              {lang === "en" ? "Operational Metric" : "العملية التشغيلية"}
            </div>
            <div className="col-span-6 md:col-span-3 text-center text-red-400">
              {t.comparison.withoutLabel}
            </div>
            <div className="col-span-6 md:col-span-4 text-center text-emerald-400 flex items-center justify-center space-x-1 rtl:space-x-reverse">
              <ShieldCheck className="w-4 h-4" />
              <span>{t.comparison.withLabel}</span>
            </div>
          </div>

          {/* Comparison Rows */}
          <div className="space-y-4">
            {t.comparison.items.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-12 gap-4 items-center bg-slate-900/80 border border-slate-800/80 p-5 sm:p-6 rounded-2xl hover:bg-slate-850/50 hover:border-slate-700 transition-all duration-300"
                id={`comparison-row-${index}`}
              >
                {/* Metric Label */}
                <div className="col-span-12 md:col-span-5 flex items-center space-x-3.5 rtl:space-x-reverse">
                  <div className="w-10 h-10 rounded-xl bg-slate-850 flex items-center justify-center border border-slate-750 shadow-sm text-slate-300">
                    {getIcon(item.iconName)}
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-white text-base">
                      {item.label}
                    </h4>
                    <span className="text-xs text-slate-500">
                      {lang === "en" ? `Process Optimization #${index + 1}` : `مسار التحسين الآلي #${index + 1}`}
                    </span>
                  </div>
                </div>

                {/* Without Business PAD */}
                <div className="col-span-6 md:col-span-3 text-center">
                  <div className="inline-block px-3.5 py-2 rounded-xl bg-red-500/10 text-red-450 font-sans font-bold text-sm sm:text-base border border-red-500/20">
                    {item.withoutVal}
                  </div>
                </div>

                {/* With Business PAD (glowing container) */}
                <div className="col-span-6 md:col-span-4 text-center">
                  <div className="relative group overflow-hidden inline-flex flex-col items-center justify-center w-full py-2.5 px-4 rounded-xl bg-gradient-to-tr from-emerald-500/10 to-teal-500/10 text-emerald-400 font-sans font-extrabold text-sm sm:text-base border border-emerald-500/30 shadow-sm shadow-emerald-500/5 hover:border-emerald-400 transition-all duration-200">
                    <span className="z-10">{item.withVal}</span>
                    <span className="z-10 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-emerald-400 mt-0.5">
                      {item.saving}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
