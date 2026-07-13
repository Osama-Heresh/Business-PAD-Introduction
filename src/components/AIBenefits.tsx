/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Sparkles, Bot, BrainCircuit, Zap, CheckCircle, RefreshCcw, Send, Check } from "lucide-react";
import { TranslationSchema } from "../types";
import { Language } from "../translations";

interface AIBenefitsProps {
  lang: Language;
  t: TranslationSchema;
}

export default function AIBenefits({ lang, t }: AIBenefitsProps) {
  const [activePromptIndex, setActivePromptIndex] = useState<number>(0);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  // Sample prompt-response simulation
  const prompts = [
    {
      trigger: {
        en: "Generate Sales Agreement",
        ar: "صياغة عقد مبيعات"
      },
      promptText: {
        en: "Draft a corporate services contract for Vanguard group with a 15-day SLA and standard force majeure.",
        ar: "اكتب مسودة اتفاقية خدمات تجارية لمجموعة فانغارد مع الالتزام باتفاقية مستوى خدمة 15 يوماً وشروط القوة القاهرة القياسية."
      },
      responseText: {
        en: "CONTRACT AGREEMENT: Provided services to Vanguard Enterprise by Business PAD. Under Section 4, client will receive high-fidelity system modules within a 15-day Service Level Agreement (SLA). Parties comply with standard global liabilities...",
        ar: "اتفاقية تعاقدية: تقديم الخدمات لمجموعة فانغارد بواسطة منصة Business PAD. بموجب البند الرابع، يلتزم الطرف الأول بتوفير الوحدات التقنية خلال اتفاقية مستوى الخدمة البالغة 15 يوماً (SLA)، مع الخضوع لشروط القوة القاهرة القياسية..."
      }
    },
    {
      trigger: {
        en: "Summarize Board Meeting",
        ar: "تلخيص اجتماع الإدارة"
      },
      promptText: {
        en: "Extract core action items and assigned roles from the June operational reviews meeting transcript.",
        ar: "استخرج بنود العمل الأساسية والمسؤوليات الموزعة من مسودة اجتماع مراجعة العمليات لشهر يونيو الماضي."
      },
      responseText: {
        en: "DECISIONS SUMMARY:\n1. HR Division to standardize corporate welcome pathways by July 15 (Owner: VP Laila).\n2. Finance team to audit cloud software expenditures (Owner: CFO Elena).\n3. Standardized SOP registers deployed immediately.",
        ar: "ملخص القرارات والتكليفات:\n1. قسم الموارد البشرية يلتزم بتوحيد مسار تأهيل الموظفين الجدد بحلول 15 يوليو (المسؤول: أ. ليلى).\n2. الفريق المالي يراجع اشتراكات البرمجيات السحابية الملغاة (المسؤول: أ. إيلينا)."
      }
    },
    {
      trigger: {
        en: "Translate Manual to Arabic",
        ar: "ترجمة دليل العمل للعربية"
      },
      promptText: {
        en: "Translate our machinery safety protocols manual from English to professional Arabic.",
        ar: "ترجم دليل بروتوكولات سلامة تشغيل الآلات والمعدات الثقيلة من الإنجليزية إلى العربية الفصحى المهنية."
      },
      responseText: {
        en: "BILINGUAL PROTOCOLS:\nEN: Ensure the emergency lock is engaged before facility inspection.\nAR: تأكد من تفعيل قفل الطوارئ الخاص بالآلات والمعدات الثقيلة قبل البدء في عمليات فحص المنشأة والتدقيق التشغيلي.",
        ar: "البروتوكولات ثنائية اللغة:\nEN: Ensure the emergency lock is engaged before facility inspection.\nAR: تأكد من تفعيل قفل الطوارئ الخاص بالآلات والمعدات الثقيلة قبل البدء في عمليات فحص المنشأة والتدقيق التشغيلي."
      }
    }
  ];

  const handlePromptClick = (index: number) => {
    setIsGenerating(true);
    setActivePromptIndex(index);
    setTimeout(() => {
      setIsGenerating(false);
    }, 850);
  };

  return (
    <section id="ai-benefits" className="py-20 bg-[#0F172A] text-white relative overflow-hidden border-t border-slate-800/80">
      {/* Decorative ambient neon background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-3xl"></div>
        <div className="absolute top-[-15%] left-[-15%] w-[600px] h-[600px] rounded-full bg-blue-500/10 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Head */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{lang === "en" ? "Cognitive Intelligence" : "الذكاء الاصطناعي للمؤسسات"}</span>
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl tracking-tight leading-tight mb-4">
            {t.ai.title}
          </h2>
          <p className="font-sans text-slate-400 text-base sm:text-lg leading-relaxed">
            {t.ai.subtitle}
          </p>
        </div>

        {/* Split Screen Layout: Left 9 AI cards, Right interactive simulation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* 9 AI Benefits list (col span 7) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {t.ai.items.map((item, index) => (
              <div
                key={index}
                className="p-5 sm:p-6 rounded-2xl bg-slate-900/80 border border-slate-800/80 hover:border-emerald-500/45 hover:bg-slate-850/50 transition-all duration-300 group"
                id={`ai-benefit-card-${index}`}
              >
                <div className="w-9 h-9 rounded-xl bg-slate-850 border border-slate-750 flex items-center justify-center mb-4 text-emerald-400 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all duration-300">
                  <BrainCircuit className="w-4 h-4" />
                </div>
                <h3 className="font-sans font-bold text-sm sm:text-base mb-2 text-slate-100 group-hover:text-emerald-400 transition-colors">
                  {item.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Simulated Interactive Prompt Box (col span 5) */}
          <div className="lg:col-span-5 bg-slate-950 p-5 sm:p-6 rounded-3xl border border-slate-800 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3.5 mb-4 text-xs font-semibold text-slate-500">
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Bot className="w-4 h-4 text-blue-500" />
                <span>Business PAD AI Copilot</span>
              </div>
              <div className="flex items-center space-x-1 rtl:space-x-reverse">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>{lang === "en" ? "Secure Instance" : "خادم مشفر"}</span>
              </div>
            </div>

            {/* Quick Trigger Triggers */}
            <div className="flex flex-wrap gap-2 mb-4">
              {prompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handlePromptClick(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    activePromptIndex === idx
                      ? "bg-emerald-500 text-slate-950 border-emerald-500 shadow-md shadow-emerald-500/10"
                      : "bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700"
                  }`}
                  id={`ai-prompt-trigger-${idx}`}
                >
                  {p.trigger[lang]}
                </button>
              ))}
            </div>

            {/* Simulated Prompt Command Screen */}
            <div className="space-y-4 font-mono text-[11px] sm:text-xs">
              {/* User Prompt */}
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-slate-500 font-bold mb-1 uppercase text-[9px] tracking-wider flex justify-between">
                  <span>{lang === "en" ? "USER PROMPT" : "طلب المستخدم"}</span>
                  <Send className="w-3 h-3 text-slate-600" />
                </div>
                <p className="text-slate-200">
                  {prompts[activePromptIndex].promptText[lang]}
                </p>
              </div>

              {/* AI Output */}
              <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800 min-h-[160px] relative">
                <div className="text-emerald-400 font-bold mb-1 uppercase text-[9px] tracking-wider flex justify-between">
                  <span>{lang === "en" ? "SECURE AI RESPONSE" : "رد الذكاء الاصطناعي الآمن"}</span>
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-spin-slow" />
                </div>

                {isGenerating ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/80 rounded-xl space-y-2">
                    <RefreshCcw className="w-5 h-5 text-emerald-400 animate-spin" />
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                      {lang === "en" ? "Compiling Document..." : "جاري كتابة المعاملة..."}
                    </span>
                  </div>
                ) : (
                  <p className="text-slate-300 whitespace-pre-line leading-relaxed">
                    {prompts[activePromptIndex].responseText[lang]}
                  </p>
                )}
              </div>
            </div>

            {/* AI Warning disclaimer */}
            <div className="mt-4 text-[10px] text-slate-500 text-center flex items-center justify-center space-x-1.5 rtl:space-x-reverse select-none">
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              <span>{lang === "en" ? "Data isolated. Standard 100% HIPAA & SOC-2 compliance." : "البيانات معزولة 100% ومتوافقة مع معايير الحماية العالمية."}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
