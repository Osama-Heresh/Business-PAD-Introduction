/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  FileMinus,
  CheckSquare,
  Network,
  TrendingUp,
  Zap,
  Users,
  AlertTriangle,
  ShieldAlert,
  Lock,
  RefreshCw,
  Maximize,
  Brain,
  Star,
  Heart
} from "lucide-react";
import { TranslationSchema } from "../types";
import { Language } from "../translations";

interface BenefitsProps {
  lang: Language;
  t: TranslationSchema;
}

export default function Benefits({ lang, t }: BenefitsProps) {
  // 14 Lucide Icons matching index
  const icons = [
    <FileMinus className="w-5 h-5 text-red-500" />,
    <CheckSquare className="w-5 h-5 text-emerald-500" />,
    <Network className="w-5 h-5 text-indigo-500" />,
    <TrendingUp className="w-5 h-5 text-blue-500" />,
    <Zap className="w-5 h-5 text-amber-500" />,
    <Users className="w-5 h-5 text-pink-500" />,
    <AlertTriangle className="w-5 h-5 text-red-500" />,
    <ShieldAlert className="w-5 h-5 text-orange-500" />,
    <Lock className="w-5 h-5 text-purple-500" />,
    <RefreshCw className="w-5 h-5 text-cyan-500" />,
    <Maximize className="w-5 h-5 text-teal-500" />,
    <Brain className="w-5 h-5 text-rose-500" />,
    <Star className="w-5 h-5 text-amber-500" />,
    <Heart className="w-5 h-5 text-red-500" />
  ];

  return (
    <section id="benefits-grid" className="py-20 bg-gradient-to-b from-[#0F172A] to-[#0A1020] border-t border-slate-800/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Head */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
            <span>{lang === "en" ? "Strategic Advantages" : "المزايا الاستراتيجية"}</span>
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight mb-4">
            {t.benefits.title}
          </h2>
          <p className="font-sans text-slate-300 text-base sm:text-lg leading-relaxed">
            {t.benefits.subtitle}
          </p>
        </div>

        {/* 14 High Fidelity cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {t.benefits.items.map((benefit, index) => (
            <div
              key={index}
              className="bg-slate-900/80 border border-slate-800/80 p-6 rounded-2xl hover:border-slate-700 hover:shadow-2xl hover:shadow-slate-950/60 transition-all duration-300 flex flex-col justify-between"
              id={`benefit-item-${index}`}
            >
              <div>
                {/* Icon Circle */}
                <div className="w-10 h-10 rounded-xl bg-slate-850 border border-slate-750 shadow-sm flex items-center justify-center mb-5 text-slate-300">
                  {icons[index] || <Zap className="w-5 h-5 text-slate-400" />}
                </div>

                <h3 className="font-sans font-extrabold text-white text-base mb-2">
                  {benefit.title}
                </h3>

                <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {benefit.desc}
                </p>
              </div>

              {/* Tag marker */}
              <div className="mt-5 pt-3 border-t border-slate-800/80 text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                {lang === "en" ? `Strategy Core #${index + 1}` : `ركيزة استراتيجية #${index + 1}`}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
