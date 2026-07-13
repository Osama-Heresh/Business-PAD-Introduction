/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Folder, FileText, CheckCircle2, ChevronRight, ChevronLeft, Download, Eye, Sparkles } from "lucide-react";
import { TranslationSchema } from "../types";
import { Language } from "../translations";

interface TemplateLibraryProps {
  lang: Language;
  t: TranslationSchema;
}

export default function TemplateLibrary({ lang, t }: TemplateLibraryProps) {
  const [activeCategory, setActiveCategory] = useState<string>("Business");

  const categories = [
    "Business",
    "Finance",
    "HR",
    "Marketing",
    "Sales",
    "Operations",
    "Legal",
    "Project Management",
    "Customer Service",
    "Administration",
    "Procurement",
    "Quality",
    "Compliance",
    "IT",
    "Strategy",
    "Planning"
  ];

  // Translate category titles
  const categoryTranslations: Record<string, Record<Language, string>> = {
    Business: { en: "Business Plan", ar: "خطط العمل" },
    Finance: { en: "Finance Model", ar: "المالية والميزانية" },
    HR: { en: "Human Resources", ar: "الموارد البشرية" },
    Marketing: { en: "Marketing Strategy", ar: "الخطط التسويقية" },
    Sales: { en: "Sales Pipelines", ar: "مسارات المبيعات" },
    Operations: { en: "Operating Procedures", ar: "إجراءات التشغيل" },
    Legal: { en: "Legal Agreements", ar: "العقود والاتفاقيات" },
    "Project Management": { en: "Project Charters", ar: "إدارة المشاريع" },
    "Customer Service": { en: "Customer Support", ar: "دعم العملاء" },
    Administration: { en: "Office Administration", ar: "الشؤون الإدارية" },
    Procurement: { en: "Strategic Sourcing", ar: "المشتريات والتوريد" },
    Quality: { en: "Quality Auditing", ar: "تدقيق الجودة" },
    Compliance: { en: "Compliance Registers", ar: "سجلات الامتثال" },
    IT: { en: "IT Infrastructure", ar: "تقنية المعلومات" },
    Strategy: { en: "OKRs & Strategy", ar: "الأهداف والاستراتيجية" },
    Planning: { en: "Resource Planning", ar: "التخطيط التكتيكي" }
  };

  // Find active template item matching category key
  const activeTemplate = t.templates.items.find(
    (item) => item.category === activeCategory
  ) || t.templates.items[0];

  return (
    <section id="templates" className="py-20 bg-[#0F172A] scroll-mt-20 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Head */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
            <span>{t.templates.badge}</span>
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight mb-4">
            {t.templates.title}
          </h2>
          <p className="font-sans text-slate-300 text-base sm:text-lg leading-relaxed">
            {t.templates.subtitle}
          </p>
        </div>

        {/* Categories Bar and Document Mockup Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Categories Sidebar navigation (col span 4) */}
          <div className="lg:col-span-4 bg-slate-900/80 p-4 sm:p-6 rounded-2xl border border-slate-850/80">
            <h3 className="font-sans font-extrabold text-white text-base mb-4 flex items-center space-x-2 rtl:space-x-reverse border-b border-slate-800 pb-3 select-none">
              <Folder className="w-5 h-5 text-blue-400" />
              <span>{lang === "en" ? "Template Collections" : "مجموعات النماذج المعتمدة"}</span>
            </h3>
            
            <div className="space-y-1.5 max-h-[460px] overflow-y-auto pr-2 custom-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`w-full text-left rtl:text-right px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-150 flex justify-between items-center cursor-pointer ${
                    activeCategory === cat
                      ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/15"
                      : "bg-slate-800/40 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-750"
                  }`}
                  id={`template-collection-${cat}`}
                >
                  <span>{categoryTranslations[cat]?.[lang] || cat}</span>
                  {activeCategory === cat ? (
                    <CheckCircle2 className="w-4 h-4 text-slate-950" />
                  ) : lang === "en" ? (
                    <ChevronRight className="w-4 h-4 text-slate-500" />
                  ) : (
                    <ChevronLeft className="w-4 h-4 text-slate-500" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Live Document Mockup (col span 8) */}
          <div className="lg:col-span-8 bg-slate-900/80 rounded-3xl border border-slate-850 p-5 sm:p-8 relative">
            {/* Top decorative folder header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-800/80 pb-5 mb-6 gap-3">
              <div className="flex items-center space-x-2.5 rtl:space-x-reverse">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 shadow-sm">
                  <FileText className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h4 className="font-sans font-extrabold text-white text-lg">
                    {activeTemplate.name}
                  </h4>
                  <span className="text-xs text-slate-500 font-semibold tracking-wider uppercase">
                    {lang === "en" ? `${activeCategory} Division` : `قسم ${categoryTranslations[activeCategory]?.[lang]}`}
                  </span>
                </div>
              </div>

              {/* Tag indicator */}
              <div className="inline-flex items-center space-x-1 rtl:space-x-reverse bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold border border-emerald-500/20">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{lang === "en" ? "Ready to Deploy" : "جاهز للاستخدام"}</span>
              </div>
            </div>

            {/* Document body description text */}
            <p className="font-sans text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
              {activeTemplate.desc}
            </p>

            {/* Simulated Live Document Form Frame */}
            <div className="bg-slate-950 rounded-2xl border border-slate-850/80 p-5 sm:p-6 shadow-sm mb-8">
              <div className="flex items-center justify-between pb-3.5 border-b border-slate-850 mb-4 text-xs font-bold text-slate-500">
                <span>{lang === "en" ? "Interactive Draft Preview" : "معاينة مسودة النموذج التفاعلي"}</span>
                <span className="text-emerald-400 font-mono">B-PAD_v2.4.docx</span>
              </div>

              {/* Dynamic draft elements depending on current active collections */}
              <div className="space-y-4">
                <div className="h-4 bg-slate-850 rounded-md w-1/4"></div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="h-8 bg-slate-900 border border-dashed border-slate-800 rounded-md col-span-2"></div>
                  <div className="h-8 bg-slate-900 border border-dashed border-slate-800 rounded-md"></div>
                </div>
                <div className="h-4 bg-slate-850 rounded-md w-1/3"></div>
                <div className="space-y-2">
                  <div className="h-3 bg-slate-850 rounded-md w-full"></div>
                  <div className="h-3 bg-slate-850 rounded-md w-5/6"></div>
                  <div className="h-3 bg-slate-850 rounded-md w-2/3"></div>
                </div>
                {/* Visual form table outline mockup */}
                <div className="border border-slate-850 rounded-lg p-3 text-[10px] sm:text-xs font-mono text-slate-450 flex justify-between bg-slate-900/60">
                  <div className="flex flex-col space-y-1.5">
                    <span className="font-bold text-slate-300">PARAMETER_01:</span>
                    <span>COMPANY_NAME</span>
                    <span>OPERATIONAL_COUNTRY</span>
                  </div>
                  <div className="flex flex-col space-y-1.5 text-right rtl:text-left">
                    <span className="font-bold text-emerald-400">[METRIC_OK]</span>
                    <span>B-PAD Suite</span>
                    <span>GLOBAL_SaaS</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA action buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://gai-launch-pad-suite.vercel.app/login"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center space-x-2 rtl:space-x-reverse bg-emerald-500 text-slate-950 px-6 py-3.5 rounded-xl font-bold hover:bg-emerald-400 shadow-sm transition-all duration-150"
                id="template-cta-primary"
              >
                <span>{t.templates.ctaButton}</span>
                <Download className="w-4 h-4" />
              </a>

              <a
                href="https://gai-launch-pad-suite.vercel.app/login"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-2 rtl:space-x-reverse bg-slate-850 border border-slate-750 text-slate-300 px-6 py-3.5 rounded-xl font-bold hover:bg-slate-800 hover:text-white transition-all duration-150"
                id="template-cta-secondary"
              >
                <Eye className="w-4 h-4" />
                <span>{lang === "en" ? "Preview Fields" : "عرض الحقول"}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
