/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Briefcase, Building, ChevronRight, Star, Layers, Search, HelpCircle, Activity } from "lucide-react";
import { TranslationSchema } from "../types";
import { Language } from "../translations";

interface IndustriesProps {
  lang: Language;
  t: TranslationSchema;
}

export default function Industries({ lang, t }: IndustriesProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = [
    { key: "All", label: { en: "All Sectors", ar: "جميع القطاعات" } },
    { key: "Professional", label: { en: "Professional Services", ar: "الخدمات المهنية" } },
    { key: "Industrial", label: { en: "Industrial & Builders", ar: "القطاع الصناعي والانشائي" } },
    { key: "Services", label: { en: "Retail & Care", ar: "التجزئة والرعاية والخدمات" } },
    { key: "Finance", label: { en: "Finance & Insurance", ar: "المالية والتأمين" } },
    { key: "Public", label: { en: "Public & Civic", ar: "الجمعيات والمؤسسات العامة" } }
  ];

  const filteredIndustries = t.industries.items.filter((ind) => {
    return activeCategory === "All" || ind.category === activeCategory;
  });

  return (
    <section id="industries" className="py-20 bg-[#0F172A] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Head */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
            <span>{lang === "en" ? "Market Sectors" : "القطاعات المدعومة"}</span>
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight mb-4">
            {t.industries.title}
          </h2>
          <p className="font-sans text-slate-300 text-base sm:text-lg leading-relaxed">
            {t.industries.subtitle}
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-1.5 border-b border-slate-800 pb-6 mb-10 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                activeCategory === cat.key
                  ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/15"
                  : "bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-750"
              }`}
              id={`industry-category-${cat.key}`}
            >
              {cat.label[lang]}
            </button>
          ))}
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {filteredIndustries.map((ind, idx) => (
            <div
              key={idx}
              className="bg-slate-900/80 border border-slate-800/80 p-6 rounded-2xl hover:bg-slate-850 hover:border-slate-700 hover:shadow-2xl hover:shadow-slate-950/60 transition-all duration-300 flex flex-col justify-between group"
              id={`industry-item-${idx}`}
            >
              <div>
                {/* Header title */}
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-sans font-bold text-white text-base group-hover:text-emerald-400 transition-colors">
                    {ind.name}
                  </h3>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-850 border border-slate-750 px-2 py-0.5 rounded-md text-slate-500 select-none">
                    {ind.category}
                  </span>
                </div>

                <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {ind.desc}
                </p>
              </div>

              {/* Bottom anchor link */}
              <div className="mt-5 pt-3 border-t border-slate-800/80 flex justify-between items-center text-[11px] font-bold text-slate-500">
                <span>{lang === "en" ? "TEMPLATE READY" : "نماذج جاهزة"}</span>
                <a
                  href="https://gai-launch-pad-suite.vercel.app/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 hover:underline flex items-center space-x-1 rtl:space-x-reverse"
                >
                  <span>{lang === "en" ? "Launch Hub" : "أطلق النظام"}</span>
                </a>
              </div>
            </div>
          ))}

          {/* Fallback "Any business" card if viewing all */}
          {activeCategory === "All" && (
            <div className="bg-slate-950 text-white p-6 rounded-2xl border border-slate-850 flex flex-col justify-between shadow-2xl relative overflow-hidden">
              <div className="absolute top-[-10%] right-[-10%] w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl"></div>
              <div>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-sans font-black text-white text-base">
                    {lang === "en" ? "Any Business Sector" : "أي قطاع تجاري آخر"}
                  </h3>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/10 px-2 py-0.5 rounded-md select-none">
                    {lang === "en" ? "Universal" : "عالمي"}
                  </span>
                </div>
                <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {lang === "en"
                    ? "Our platform's drag-and-drop workflow builders, fully customizable document registers, and rich API suite are built to fit absolutely any bespoke niche workflow."
                    : "تتيح لك منشآت سير العمل المرنة بقوة السحب والإفلات، والقوالب القابلة للتخصيص الكامل، مواءمة نظام التشغيل ليناسب أي قطاع تجاري خاص ومحدد."}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-850/80 flex justify-between items-center text-[11px] font-bold text-slate-500">
                <span className="text-emerald-400">{lang === "en" ? "100% COMPATIBLE" : "متوافق 100%"}</span>
                <a
                  href="https://gai-launch-pad-suite.vercel.app/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:underline flex items-center space-x-1"
                >
                  <span>{lang === "en" ? "Start Free" : "ابدأ مجاناً"}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
