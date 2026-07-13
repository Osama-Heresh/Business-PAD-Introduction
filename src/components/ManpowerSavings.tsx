/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Users, Info, Building, Workflow, UserCheck, Star, Award } from "lucide-react";
import { TranslationSchema } from "../types";
import { Language } from "../translations";

interface ManpowerSavingsProps {
  lang: Language;
  t: TranslationSchema;
}

export default function ManpowerSavings({ lang, t }: ManpowerSavingsProps) {
  // Tier icons
  const icons = [
    <Users className="w-5 h-5 text-blue-500" />,
    <Building className="w-5 h-5 text-indigo-500" />,
    <Workflow className="w-5 h-5 text-purple-500" />,
    <Award className="w-5 h-5 text-emerald-500" />
  ];

  return (
    <section id="manpower-savings" className="py-20 bg-[#0F172A] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Head */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-4">
            <span>{lang === "en" ? "Productivity Equivalence" : "استرداد الكفاءة التشغيلية"}</span>
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight mb-4">
            {t.manpower.title}
          </h2>
          <p className="font-sans text-slate-300 text-base sm:text-lg leading-relaxed">
            {t.manpower.subtitle}
          </p>
        </div>

        {/* Corporate Size Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {t.manpower.tiers.map((tier, index) => (
            <div
              key={index}
              className="bg-slate-900/80 border border-slate-800/80 p-6 sm:p-8 rounded-2xl hover:bg-slate-850 hover:border-slate-700 hover:shadow-2xl hover:shadow-slate-950/60 transition-all duration-300 flex flex-col justify-between group"
              id={`manpower-tier-card-${index}`}
            >
              <div>
                {/* Header row */}
                <div className="flex justify-between items-center mb-5 border-b border-slate-800 pb-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-850 border border-slate-750 shadow-sm flex items-center justify-center mb-0 group-hover:scale-110 group-hover:bg-slate-700 group-hover:text-white transition-all duration-300 text-slate-350">
                    {icons[index]}
                  </div>
                  <span className="text-xs font-bold text-slate-500 font-mono">{tier.size}</span>
                </div>

                <h3 className="font-sans font-extrabold text-white text-base sm:text-lg mb-2">
                  {tier.name}
                </h3>

                {/* Big saving claim */}
                <div className="text-sm font-bold text-emerald-400 mb-4 bg-emerald-500/10 px-3 py-2 rounded-xl border border-emerald-500/20">
                  {tier.saving}
                </div>

                <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {tier.desc}
                </p>
              </div>

              {/* Arrow linkage */}
              <div className="mt-6 pt-4 border-t border-slate-800/80 text-[10px] sm:text-xs font-bold uppercase text-slate-500 group-hover:text-emerald-400 transition-colors">
                {lang === "en" ? "Deployable core" : "تهيئة تشغيلية جاهزة"}
              </div>
            </div>
          ))}
        </div>

        {/* Executive Philosophical Clarification Card (Centered) */}
        <div className="max-w-4xl mx-auto bg-slate-950/40 text-white rounded-3xl p-6 sm:p-10 border border-slate-800 relative overflow-hidden shadow-2xl">
          {/* Decorative faint circles */}
          <div className="absolute top-[-20%] right-[-10%] w-64 h-64 rounded-full bg-emerald-500/5 blur-3xl"></div>

          <div className="flex flex-col md:flex-row gap-6 sm:gap-8 items-start relative z-10">
            {/* Round info icon */}
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20 shrink-0 mx-auto md:mx-0">
              <Info className="w-6 h-6" />
            </div>

            <div className="text-center md:text-left rtl:md:text-right">
              <h3 className="font-sans font-extrabold text-lg sm:text-xl text-slate-100 mb-3 flex items-center justify-center md:justify-start space-x-2 rtl:space-x-reverse">
                <UserCheck className="w-5 h-5 text-emerald-400" />
                <span>{t.manpower.philosophyTitle}</span>
              </h3>
              <p className="font-sans text-sm sm:text-base text-slate-400 leading-relaxed">
                {t.manpower.philosophyDesc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
