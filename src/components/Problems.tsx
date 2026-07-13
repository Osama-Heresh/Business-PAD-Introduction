/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  FileSpreadsheet,
  Folders,
  Clock,
  FileWarning,
  MessageSquareOff,
  CalendarDays,
  BrainCircuit,
  Copy,
  UserX,
  UserPlus,
  Workflow,
  EyeOff
} from "lucide-react";
import { TranslationSchema } from "../types";
import { Language } from "../translations";

interface ProblemsProps {
  lang: Language;
  t: TranslationSchema;
}

export default function Problems({ lang, t }: ProblemsProps) {
  // Map icons based on translation item indices
  const icons = [
    <FileSpreadsheet className="w-6 h-6 text-red-500" />,
    <Folders className="w-6 h-6 text-amber-500" />,
    <Clock className="w-6 h-6 text-blue-500" />,
    <FileWarning className="w-6 h-6 text-orange-500" />,
    <MessageSquareOff className="w-6 h-6 text-indigo-500" />,
    <CalendarDays className="w-6 h-6 text-pink-500" />,
    <BrainCircuit className="w-6 h-6 text-purple-500" />,
    <Copy className="w-6 h-6 text-cyan-500" />,
    <UserX className="w-6 h-6 text-emerald-500" />,
    <UserPlus className="w-6 h-6 text-yellow-500" />,
    <Workflow className="w-6 h-6 text-teal-500" />,
    <EyeOff className="w-6 h-6 text-violet-500" />
  ];

  return (
    <section id="problems" className="py-20 bg-[#0F172A] border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Head */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-wider mb-4">
            <span>{lang === "en" ? "Operational Roadblocks" : "العقبات التشغيلية"}</span>
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight mb-4">
            {t.problems.title}
          </h2>
          <p className="font-sans text-slate-300 text-base sm:text-lg leading-relaxed">
            {t.problems.subtitle}
          </p>
        </div>

        {/* 12 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.problems.items.map((item, index) => (
            <div
              key={index}
              className="relative group bg-slate-900/80 border border-slate-800/80 p-6 sm:p-8 rounded-2xl hover:border-slate-700/80 hover:bg-slate-850 hover:shadow-2xl hover:shadow-slate-950/60 transition-all duration-300"
              id={`problem-card-${index}`}
            >
              {/* Icon Container with beautiful ambient hover background */}
              <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-slate-700 group-hover:text-white transition-all duration-300">
                {icons[index] || <FileWarning className="w-6 h-6 text-slate-400" />}
              </div>

              {/* Title */}
              <h3 className="font-sans font-bold text-lg text-white mb-3 group-hover:text-emerald-400 transition-colors duration-200">
                {item.title}
              </h3>

              {/* Description */}
              <p className="font-sans text-sm text-slate-400 leading-relaxed">
                {item.desc}
              </p>

              {/* Bottom decorative bar */}
              <div className="absolute bottom-0 left-0 right-0 h-1.5 rounded-b-2xl bg-gradient-to-r from-red-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
