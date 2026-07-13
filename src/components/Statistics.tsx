/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { TrendingUp, Percent, Hourglass, HelpCircle, Activity, Globe, Zap, ArrowUpRight } from "lucide-react";
import { TranslationSchema } from "../types";
import { Language } from "../translations";

interface StatisticsProps {
  lang: Language;
  t: TranslationSchema;
}

export default function Statistics({ lang, t }: StatisticsProps) {
  // Simple trigger to simulate counting animation on component load
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimated(true);
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  // Icon mapping matching each metric index
  const icons = [
    <Percent className="w-5 h-5 text-emerald-500" />,
    <Hourglass className="w-5 h-5 text-blue-500" />,
    <Activity className="w-5 h-5 text-indigo-500" />,
    <TrendingUp className="w-5 h-5 text-pink-500" />,
    <Zap className="w-5 h-5 text-amber-500" />,
    <Globe className="w-5 h-5 text-cyan-500" />,
    <Percent className="w-5 h-5 text-red-500" />,
    <Globe className="w-5 h-5 text-teal-500" />
  ];

  return (
    <section id="statistics" className="py-20 bg-[#0F172A] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Head */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
            <span>{lang === "en" ? "Performance Metrics" : "إحصائيات الكفاءة"}</span>
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight mb-4">
            {t.stats.title}
          </h2>
          <p className="font-sans text-slate-300 text-base sm:text-lg leading-relaxed">
            {t.stats.subtitle}
          </p>
        </div>

        {/* 8 Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {t.stats.items.map((item, index) => (
            <div
              key={index}
              className="bg-slate-900/80 border border-slate-800/80 p-6 sm:p-8 rounded-2xl hover:bg-slate-850 hover:border-slate-700 hover:shadow-2xl hover:shadow-slate-950/60 transition-all duration-300 relative group overflow-hidden"
              id={`stat-card-${index}`}
            >
              {/* Decorative faint glow */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-tr from-transparent to-emerald-500/5 rounded-bl-3xl group-hover:scale-150 transition-transform duration-500"></div>

              {/* Icon */}
              <div className="w-10 h-10 rounded-xl bg-slate-850 border border-slate-750 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-slate-700 group-hover:text-white transition-all duration-300 text-slate-350">
                {icons[index] || <TrendingUp className="w-5 h-5 text-slate-400" />}
              </div>

              {/* Number Value */}
              <div className="font-sans font-black text-3xl sm:text-4xl lg:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-blue-500 tracking-tight mb-2 select-none flex items-center">
                <span className={`transition-all duration-1000 ${animated ? "opacity-100 translate-y-0" : "opacity-50 translate-y-1"}`}>
                  {item.value}
                </span>
                <ArrowUpRight className="w-5 h-5 text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity ml-1.5 rtl:mr-1.5 rtl:ml-0" />
              </div>

              {/* Label */}
              <h3 className="font-sans font-bold text-white text-sm sm:text-base mb-2">
                {item.label}
              </h3>

              {/* Description */}
              <p className="font-sans text-xs text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
