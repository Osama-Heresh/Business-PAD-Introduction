/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Check, ShieldCheck, Mail, HelpCircle, ExternalLink } from "lucide-react";
import { TranslationSchema } from "../types";
import { Language } from "../translations";

interface PricingProps {
  lang: Language;
  t: TranslationSchema;
}

export default function Pricing({ lang, t }: PricingProps) {
  return (
    <section id="pricing" className="py-20 bg-[#0F172A] border-t border-slate-800/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Head */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
            <span>{lang === "en" ? "Subscription Models" : "خطط الاشتراكات"}</span>
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight mb-4">
            {t.pricing.title}
          </h2>
          <p className="font-sans text-slate-300 text-base sm:text-lg leading-relaxed">
            {t.pricing.subtitle}
          </p>
        </div>

        {/* 3 Pricing cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {t.pricing.tiers.map((tier, index) => {
            const isProfessional = index === 1; // Middle card
            return (
              <div
                key={index}
                className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative transition-all duration-300 ${
                  isProfessional
                    ? "bg-slate-900 text-white border-2 border-emerald-500 shadow-2xl scale-102 lg:translate-y-[-10px] z-10"
                    : "bg-slate-900/80 text-white border border-slate-800/80 hover:border-slate-700 shadow-md"
                }`}
                id={`pricing-card-${index}`}
              >
                {/* Most Adopted Ribbon */}
                {isProfessional && (
                  <span className="absolute top-4 right-6 bg-emerald-500 text-slate-950 text-[10px] sm:text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-md rtl:left-6 rtl:right-auto">
                    {t.pricing.popularBadge}
                  </span>
                )}

                <div>
                  {/* Card Head */}
                  <div className="border-b border-gray-100/10 pb-6 mb-6">
                    <h3 className={`font-sans font-black text-xl mb-2 ${isProfessional ? "text-emerald-400" : "text-white"}`}>
                      {tier.name}
                    </h3>
                    <p className={`text-xs sm:text-sm leading-relaxed mb-6 ${isProfessional ? "text-slate-400" : "text-slate-400"}`}>
                      {tier.tagline}
                    </p>

                    {/* Cost Title */}
                    <div className="mb-1">
                      <span className={`text-xl sm:text-2xl font-black ${isProfessional ? "text-white" : "text-white"}`}>
                        {t.pricing.contactUs}
                      </span>
                    </div>
                    <span className={`text-[10px] sm:text-xs font-semibold ${isProfessional ? "text-slate-500" : "text-slate-500"}`}>
                      {t.pricing.perUserMonth}
                    </span>
                  </div>

                  {/* Checklist Features */}
                  <ul className="space-y-4 mb-8">
                    {tier.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-3 rtl:space-x-reverse text-xs sm:text-sm">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          isProfessional ? "bg-emerald-500/10 text-emerald-400" : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                        }`}>
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span className={isProfessional ? "text-slate-300" : "text-slate-300"}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Primary CTA button pointing to standard login portal */}
                <a
                  href="https://gai-launch-pad-suite.vercel.app/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full inline-flex items-center justify-center space-x-2 rtl:space-x-reverse py-3.5 rounded-xl font-extrabold transition-all duration-150 text-sm ${
                    isProfessional
                      ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-lg shadow-emerald-500/15"
                      : "bg-slate-800 border border-slate-700 text-white hover:bg-slate-750 hover:border-slate-600 shadow-md"
                  }`}
                  id={`pricing-cta-${index}`}
                >
                  <span>{tier.cta}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
