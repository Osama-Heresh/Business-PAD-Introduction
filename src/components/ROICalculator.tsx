/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Calculator, Hourglass, DollarSign, Sparkles, TrendingUp, CheckCircle, HelpCircle } from "lucide-react";
import { TranslationSchema } from "../types";
import { Language } from "../translations";

interface ROICalculatorProps {
  lang: Language;
  t: TranslationSchema;
}

export default function ROICalculator({ lang, t }: ROICalculatorProps) {
  // Calculator states
  const [employees, setEmployees] = useState<number>(30);
  const [salary, setSalary] = useState<number>(3500);
  const [hoursWasted, setHoursWasted] = useState<number>(8);

  // Assumptions
  // Average employee saves 6 hours per week (midpoint of 4-8 hours) if hoursWasted is >= 6
  // Or we say they save 75% of the wasted hours up to max 8.
  const hoursSavedPerWeek = Math.min(hoursWasted * 0.75, 8);
  const monthlyHoursSaved = Math.round(employees * hoursSavedPerWeek * 4.33);
  
  // Salary conversions (assume 160 working hours per month)
  const hourlyRate = salary / 160;
  const monthlySavings = Math.round(monthlyHoursSaved * hourlyRate);
  const yearlySavings = monthlySavings * 12;

  // Assume average platform subscription cost is $15 per user per month
  const estimatedPlatformCostYearly = employees * 15 * 12;
  const estimatedROI = estimatedPlatformCostYearly > 0 
    ? Math.round(((yearlySavings - estimatedPlatformCostYearly) / estimatedPlatformCostYearly) * 100)
    : 0;

  // Chart data: monthly cumulative savings for 12 months
  const monthlyCumulative = Array.from({ length: 6 }, (_, idx) => {
    const monthIndex = (idx + 1) * 2; // Months 2, 4, 6, 8, 10, 12
    return {
      month: lang === "en" ? `M${monthIndex}` : `ش${monthIndex}`,
      saved: Math.round(monthlySavings * monthIndex)
    };
  });

  const maxSavedVal = monthlySavings * 12;

  return (
    <section id="roi-calculator" className="py-20 bg-[#0F172A] scroll-mt-20 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Head */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
            <span>{lang === "en" ? "Financial Predictor" : "مؤشر الوفر المالي"}</span>
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight mb-4">
            {t.roi.title}
          </h2>
          <p className="font-sans text-slate-300 text-base sm:text-lg leading-relaxed">
            {t.roi.subtitle}
          </p>
        </div>

        {/* Calculator layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch max-w-6xl mx-auto">
          {/* Inputs (Col span 5) */}
          <div className="lg:col-span-5 bg-slate-900/80 border border-slate-800 p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="font-sans font-bold text-white text-lg mb-6 flex items-center space-x-2 rtl:space-x-reverse border-b border-slate-800 pb-3">
                <Calculator className="w-5 h-5 text-blue-400" />
                <span>{t.roi.calculatorTitle}</span>
              </h3>

              {/* Number of Employees */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-semibold text-slate-300">{t.roi.numEmployees}</label>
                  <span className="text-sm font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 rounded-lg">{employees}</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="500"
                  step="5"
                  value={employees}
                  onChange={(e) => setEmployees(Number(e.target.value))}
                  className="w-full h-2 bg-slate-850 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1.5 font-mono">
                  <span>5</span>
                  <span>100</span>
                  <span>250</span>
                  <span>500</span>
                </div>
              </div>

              {/* Average Salary */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-semibold text-slate-300">{t.roi.avgSalary}</label>
                  <span className="text-sm font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 rounded-lg">
                    ${salary.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="15000"
                  step="250"
                  value={salary}
                  onChange={(e) => setSalary(Number(e.target.value))}
                  className="w-full h-2 bg-slate-850 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1.5 font-mono">
                  <span>$1,000</span>
                  <span>$5,000</span>
                  <span>$10,000</span>
                  <span>$15,000</span>
                </div>
              </div>

              {/* Hours Wasted per Employee per Week */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-semibold text-slate-300">{t.roi.hoursWasted}</label>
                  <span className="text-sm font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 rounded-lg">
                    {hoursWasted} {lang === "en" ? "hrs" : "ساعة"}
                  </span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="20"
                  step="1"
                  value={hoursWasted}
                  onChange={(e) => setHoursWasted(Number(e.target.value))}
                  className="w-full h-2 bg-slate-850 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1.5 font-mono">
                  <span>2 {lang === "en" ? "hrs" : "ساعة"}</span>
                  <span>8 {lang === "en" ? "hrs" : "ساعة"}</span>
                  <span>14 {lang === "en" ? "hrs" : "ساعة"}</span>
                  <span>20 {lang === "en" ? "hrs" : "ساعة"}</span>
                </div>
              </div>
            </div>

            {/* Micro Assumed Disclaimer */}
            <p className="text-[10px] sm:text-xs text-slate-400 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-850/80 italic">
              {t.roi.note}
            </p>
          </div>

          {/* Results Display + Custom SVG Charts (Col span 7) */}
          <div className="lg:col-span-7 bg-slate-900/80 text-white border border-slate-800 p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="font-sans font-bold text-slate-100 text-lg mb-6 flex items-center space-x-2 rtl:space-x-reverse border-b border-slate-850 pb-3">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                <span>{t.roi.resultsTitle}</span>
              </h3>

              {/* Primary Counter Row */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {/* Hours Reclaimed */}
                <div className="p-4 rounded-2xl bg-slate-950/40 border border-slate-850/80 flex items-center space-x-3 rtl:space-x-reverse">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20">
                    <Hourglass className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] sm:text-xs text-slate-400 font-semibold uppercase">{t.roi.monthlyHoursSaved}</div>
                    <div className="text-lg sm:text-2xl font-black text-white">{monthlyHoursSaved.toLocaleString()} {lang === "en" ? "hrs" : "ساعة"}</div>
                  </div>
                </div>

                {/* Money Reclaimed Monthly */}
                <div className="p-4 rounded-2xl bg-slate-950/40 border border-slate-850/80 flex items-center space-x-3 rtl:space-x-reverse">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                    <DollarSign className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] sm:text-xs text-slate-400 font-semibold uppercase">{t.roi.monthlyMoneySaved}</div>
                    <div className="text-lg sm:text-2xl font-black text-emerald-400">${monthlySavings.toLocaleString()}</div>
                  </div>
                </div>
              </div>

              {/* Massive Yearly Saved Frame */}
              <div className="p-6 rounded-2xl bg-gradient-to-tr from-slate-950 to-slate-900/40 border border-slate-850/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                  <div className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1">{t.roi.yearlyMoneySaved}</div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-white bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-emerald-400">
                    ${yearlySavings.toLocaleString()}
                  </div>
                </div>

                <div className="text-left rtl:text-right">
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">{t.roi.estimatedROI}</div>
                  <div className="inline-flex items-center space-x-1.5 rtl:space-x-reverse bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-black border border-emerald-500/20">
                    <TrendingUp className="w-3.5 h-3.5 animate-bounce-slow" />
                    <span>+{estimatedROI}% ROI</span>
                  </div>
                </div>
              </div>

              {/* Custom SVG Cumulative Monthly Savings Line Chart */}
              <div className="mb-6">
                <div className="flex justify-between items-center text-xs text-slate-400 mb-3 select-none">
                  <span className="font-bold uppercase tracking-wider">{lang === "en" ? "Cumulative 12-Month Profit Curve" : "منحنى الوفورات التراكمية خلال 12 شهراً"}</span>
                  <span className="text-[10px] font-mono text-emerald-400">MAX: ${maxSavedVal.toLocaleString()}</span>
                </div>

                <div className="h-28 w-full bg-slate-950 rounded-xl p-3 border border-slate-850 flex items-end">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 100 30" preserveAspectRatio="none">
                    {/* SVG Line path */}
                    <path
                      d={`M 0,30 L 20,${30 - (monthlySavings * 2 / maxSavedVal * 30)} L 40,${30 - (monthlySavings * 4 / maxSavedVal * 30)} L 60,${30 - (monthlySavings * 6 / maxSavedVal * 30)} L 80,${30 - (monthlySavings * 8 / maxSavedVal * 30)} L 100,${30 - (monthlySavings * 12 / maxSavedVal * 30)}`}
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    {/* Glow Area under path */}
                    <path
                      d={`M 0,30 L 20,${30 - (monthlySavings * 2 / maxSavedVal * 30)} L 40,${30 - (monthlySavings * 4 / maxSavedVal * 30)} L 60,${30 - (monthlySavings * 6 / maxSavedVal * 30)} L 80,${30 - (monthlySavings * 8 / maxSavedVal * 30)} L 100,${30 - (monthlySavings * 12 / maxSavedVal * 30)} L 100,30 Z`}
                      fill="url(#gradient-green)"
                      opacity="0.15"
                    />
                    {/* Gradient definition */}
                    <defs>
                      <linearGradient id="gradient-green" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {/* Nodes */}
                    <circle cx="20" cy={30 - (monthlySavings * 2 / maxSavedVal * 30)} r="1.2" fill="#10b981" />
                    <circle cx="40" cy={30 - (monthlySavings * 4 / maxSavedVal * 30)} r="1.2" fill="#10b981" />
                    <circle cx="60" cy={30 - (monthlySavings * 6 / maxSavedVal * 30)} r="1.2" fill="#10b981" />
                    <circle cx="80" cy={30 - (monthlySavings * 8 / maxSavedVal * 30)} r="1.2" fill="#10b981" />
                    <circle cx="100" cy={30 - (monthlySavings * 12 / maxSavedVal * 30)} r="1.5" fill="#3b82f6" stroke="#fff" strokeWidth="0.4" />
                  </svg>
                </div>

                {/* Chart labels */}
                <div className="flex justify-between text-[10px] text-slate-500 mt-2 font-mono select-none px-1">
                  <span>{lang === "en" ? "Month 2" : "الشهر 2"}</span>
                  <span>{lang === "en" ? "Month 4" : "الشهر 4"}</span>
                  <span>{lang === "en" ? "Month 6" : "الشهر 6"}</span>
                  <span>{lang === "en" ? "Month 8" : "الشهر 8"}</span>
                  <span>{lang === "en" ? "Month 10" : "الشهر 10"}</span>
                  <span className="text-emerald-400 font-bold">{lang === "en" ? "Month 12" : "الشهر 12"}</span>
                </div>
              </div>
            </div>

            {/* Call to action button */}
            <a
              href="https://gai-launch-pad-suite.vercel.app/login"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center space-x-2 rtl:space-x-reverse bg-emerald-500 text-slate-950 py-3.5 rounded-xl font-extrabold hover:bg-emerald-400 transition-colors shadow-lg shadow-emerald-500/10 active:scale-99"
              id="roi-cta"
            >
              <span>{t.roi.ctaButton}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
