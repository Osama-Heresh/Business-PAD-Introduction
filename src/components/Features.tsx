/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import {
  Files,
  Layout,
  Trello,
  TrendingUp,
  Megaphone,
  Coins,
  UserCheck,
  Settings,
  PenTool,
  Receipt,
  FileEdit,
  BarChart3,
  HeartHandshake,
  BookOpen,
  ListCheck,
  Calendar,
  Workflow,
  KeyRound,
  Bot,
  LineChart,
  Search,
  Cloud,
  BellRing,
  History,
  Grid,
  Filter
} from "lucide-react";
import { TranslationSchema } from "../types";
import { Language } from "../translations";

interface FeaturesProps {
  lang: Language;
  t: TranslationSchema;
}

export default function Features({ lang, t }: FeaturesProps) {
  const [activeTab, setActiveTab] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Category translations helper
  const categoryLabels: Record<string, Record<Language, string>> = {
    All: { en: "All Engines", ar: "جميع الأنظمة" },
    Documents: { en: "Document Intelligence", ar: "ذكاء المستندات" },
    Growth: { en: "Growth & CRM", ar: "النمو والعملاء" },
    Finance: { en: "Finance & Billing", ar: "المالية والفواتير" },
    Operations: { en: "Operations & HR", ar: "العمليات والموارد" },
    Collaboration: { en: "Team Collaboration", ar: "التنسيق والتعاون" },
    "Core Technology": { en: "Core Technology", ar: "التقنيات الأساسية" }
  };

  // 24 Lucide icons map matching index
  const icons = [
    <Files className="w-5 h-5 text-blue-500" />,
    <Layout className="w-5 h-5 text-emerald-500" />,
    <Trello className="w-5 h-5 text-indigo-500" />,
    <TrendingUp className="w-5 h-5 text-cyan-500" />,
    <Megaphone className="w-5 h-5 text-red-500" />,
    <Coins className="w-5 h-5 text-amber-500" />,
    <UserCheck className="w-5 h-5 text-teal-500" />,
    <Settings className="w-5 h-5 text-orange-500" />,
    <PenTool className="w-5 h-5 text-rose-500" />,
    <Receipt className="w-5 h-5 text-pink-500" />,
    <FileEdit className="w-5 h-5 text-violet-500" />,
    <BarChart3 className="w-5 h-5 text-sky-500" />,
    <HeartHandshake className="w-5 h-5 text-purple-500" />,
    <BookOpen className="w-5 h-5 text-indigo-500" />,
    <ListCheck className="w-5 h-5 text-emerald-500" />,
    <Calendar className="w-5 h-5 text-blue-500" />,
    <Workflow className="w-5 h-5 text-teal-500" />,
    <KeyRound className="w-5 h-5 text-orange-500" />,
    <Bot className="w-5 h-5 text-indigo-500" />,
    <LineChart className="w-5 h-5 text-pink-500" />,
    <Search className="w-5 h-5 text-cyan-500" />,
    <Cloud className="w-5 h-5 text-blue-500" />,
    <BellRing className="w-5 h-5 text-red-500" />,
    <History className="w-5 h-5 text-amber-500" />
  ];

  // Filters items based on active category tab AND search queries
  const filteredItems = t.features.items.map((item, index) => ({
    ...item,
    icon: icons[index] || <Grid className="w-5 h-5 text-slate-500" />,
    index
  })).filter((item) => {
    const matchesTab = activeTab === "All" || item.category === activeTab;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <section id="features" className="py-20 bg-gradient-to-b from-[#0F172A] to-[#0A1020] scroll-mt-20 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Head */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
            <span>{lang === "en" ? "Interactive Modules" : "الوحدات والأنظمة"}</span>
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight mb-4">
            {t.features.title}
          </h2>
          <p className="font-sans text-slate-300 text-base sm:text-lg leading-relaxed">
            {t.features.subtitle}
          </p>
        </div>

        {/* Categories Bar and Search Filter */}
        <div className="mb-10 flex flex-col lg:flex-row justify-between items-center gap-4 border-b border-slate-800 pb-6">
          {/* Tabs */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-1.5 w-full lg:w-auto">
            {Object.keys(categoryLabels).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                  activeTab === cat
                    ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/15 scale-102"
                    : "bg-slate-800/50 text-slate-400 hover:text-white border border-slate-750 hover:bg-slate-800"
                }`}
                id={`feature-tab-${cat}`}
              >
                {categoryLabels[cat][lang]}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full lg:w-72">
            <input
              type="text"
              placeholder={lang === "en" ? "Search features..." : "البحث في الميزات..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-750 bg-slate-900 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15 rtl:pl-4 rtl:pr-10 transition-all text-slate-100"
              id="feature-search"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 rtl:left-auto rtl:right-3.5" />
          </div>
        </div>

        {/* Bento Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.index}
                className="group bg-slate-900/80 border border-slate-800 p-6 rounded-2xl hover:border-slate-700 hover:shadow-xl hover:shadow-slate-950/60 transition-all duration-300 flex flex-col justify-between"
                id={`feature-card-${item.index}`}
              >
                <div>
                  {/* Icon and category indicator */}
                  <div className="flex justify-between items-center mb-5">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center border border-slate-700 shadow-sm group-hover:scale-110 group-hover:bg-slate-700 group-hover:text-white transition-all duration-300 animate-fade-in">
                      {item.icon}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-800/80 border border-slate-750 px-2 py-0.5 rounded-md">
                      {categoryLabels[item.category]?.[lang] || item.category}
                    </span>
                  </div>

                  {/* Feature Title */}
                  <h3 className="font-sans font-bold text-base text-white mb-2 group-hover:text-emerald-400 transition-colors duration-200">
                    {item.title}
                  </h3>

                  {/* Feature description */}
                  <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Micro CTA arrow link */}
                <div className="mt-5 pt-4 border-t border-slate-800/80 flex justify-between items-center">
                  <span className="text-[11px] font-bold text-slate-500 select-none">MODULE #{item.index + 1}</span>
                  <a
                    href="https://gai-launch-pad-suite.vercel.app/login"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 hover:underline flex items-center space-x-1"
                  >
                    <span>{lang === "en" ? "Explore" : "استكشف"}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-slate-900/80 rounded-2xl border border-slate-850 p-8">
            <Filter className="w-12 h-12 text-slate-500 mx-auto mb-3" />
            <p className="text-slate-400 font-medium">
              {lang === "en" ? "No matching modules found." : "لا توجد نتائج تطابق ميزات البحث."}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
