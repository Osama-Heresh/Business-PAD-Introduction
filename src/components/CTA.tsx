/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ExternalLink, Sparkles, ShieldCheck } from "lucide-react";
import { TranslationSchema } from "../types";
import { Language } from "../translations";

interface CTAProps {
  lang: Language;
  t: TranslationSchema;
}

export default function CTA({ lang, t }: CTAProps) {
  return (
    <section id="cta" className="py-24 bg-[#0B1121] border-t border-slate-800/80 text-white relative overflow-hidden">
      {/* Background neon visual glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-gradient-to-r from-blue-500/10 to-emerald-500/10 blur-3xl"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Sparkles icon */}
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500/10 to-blue-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-8 animate-pulse">
          <Sparkles className="w-6 h-6 text-emerald-400" />
        </div>

        {/* Headline */}
        <h2 className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight mb-6 leading-tight">
          {t.cta.title}
        </h2>

        {/* Subtitle */}
        <p className="font-sans text-slate-400 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
          {t.cta.subtitle}
        </p>

        {/* Big Action Button */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <a
            href="https://gai-launch-pad-suite.vercel.app/login"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 rtl:space-x-reverse bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 px-10 py-4.5 rounded-xl text-base sm:text-lg font-black hover:from-emerald-400 hover:to-teal-300 hover:scale-103 hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-200"
            id="bottom-cta-launch-btn"
          >
            <span>{t.cta.button}</span>
            <ExternalLink className="w-5 h-5 text-slate-900" />
          </a>
        </div>

        {/* Bottom trust bar */}
        <div className="mt-12 flex flex-wrap justify-center items-center gap-6 text-xs text-slate-500 select-none">
          <span className="flex items-center space-x-1.5 rtl:space-x-reverse">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>{lang === "en" ? "SOC 2 Type II Encrypted" : "حماية SOC 2 مشفرة"}</span>
          </span>
          <span className="hidden sm:inline text-slate-700">•</span>
          <span className="flex items-center space-x-1.5 rtl:space-x-reverse">
            <ShieldCheck className="w-4 h-4 text-blue-500" />
            <span>{lang === "en" ? "Bilingual English & Arabic" : "دعم كامل للعربية والإنجليزية"}</span>
          </span>
          <span className="hidden sm:inline text-slate-700">•</span>
          <span className="flex items-center space-x-1.5 rtl:space-x-reverse">
            <ShieldCheck className="w-4 h-4 text-teal-500" />
            <span>{lang === "en" ? "14-Day Free Concept" : "تجربة مخصصة 14 يوماً"}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
