/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Play, ShieldCheck, ArrowRight, ArrowLeft, Star, Monitor, PlayCircle, X, Check } from "lucide-react";
import { TranslationSchema } from "../types";
import { Language } from "../translations";
import dashboardImg from "../assets/images/dashboard_illustration_1783975340285.jpg";

interface HeroProps {
  lang: Language;
  t: TranslationSchema;
}

export default function Hero({ lang, t }: HeroProps) {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-b from-[#0F172A] via-[#0D1527] to-[#0A1020] overflow-hidden">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-[100px] animate-pulse"></div>
        <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-blue-500/10 blur-[120px] animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 rtl:space-x-reverse px-4 py-1.5 rounded-full bg-slate-800/40 border border-slate-700/60 text-slate-300 text-xs sm:text-sm font-semibold mb-6 shadow-sm backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>{t.hero.badge}</span>
          </div>

          {/* Headline */}
          <h1 className="font-sans font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white leading-[1.15] mb-6">
            {lang === "en" ? (
              <>
                Run Your Entire Business From <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-blue-500">One Intelligent Platform</span>
              </>
            ) : (
              <>
                أدر شركتك بالكامل من <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-blue-500">منصة ذكية واحدة</span>
              </>
            )}
          </h1>

          {/* Subtitle */}
          <p className="font-sans text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto mb-10">
            {t.hero.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
            <a
              href="https://gai-launch-pad-suite.vercel.app/login"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 rtl:space-x-reverse bg-emerald-500 text-slate-950 px-8 py-4 rounded-xl text-base font-bold hover:bg-emerald-400 hover:shadow-xl hover:shadow-emerald-500/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              id="hero-cta-primary"
            >
              <span>{t.hero.ctaStart}</span>
              {lang === "en" ? <ArrowRight className="w-5 h-5" /> : <ArrowLeft className="w-5 h-5" />}
            </a>

            <a
              href="https://gai-launch-pad-suite.vercel.app/login"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 rtl:space-x-reverse bg-slate-800/40 border border-slate-700/60 text-slate-300 px-8 py-4 rounded-xl text-base font-bold hover:bg-slate-850 hover:border-slate-650 transition-all duration-200"
              id="hero-cta-secondary"
            >
              <span>{t.hero.ctaDemo}</span>
            </a>

            <button
              onClick={() => setIsVideoModalOpen(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 rtl:space-x-reverse text-slate-300 hover:text-emerald-400 px-6 py-4 font-bold transition-colors duration-200 cursor-pointer"
              id="hero-cta-video"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>{t.hero.ctaVideo}</span>
            </button>
          </div>
        </div>

        {/* Dashboard Showcase Illustration */}
        <div className="relative mt-4 mx-auto max-w-5xl rounded-2xl border border-slate-850 bg-slate-900/40 p-2.5 sm:p-4 shadow-2xl shadow-slate-950/80 backdrop-blur-3xl" id="hero-dashboard-frame">
          {/* Mock Window Controls */}
          <div className="flex items-center justify-between pb-3 px-2 border-b border-slate-850 mb-3 text-xs text-slate-500">
            <div className="flex space-x-1.5 rtl:space-x-reverse">
              <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
              <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
            </div>
            <div className="flex items-center space-x-1 rtl:space-x-reverse bg-slate-950/80 px-4 py-1 rounded-md text-[10px] sm:text-xs border border-slate-850">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-mono tracking-tight select-none text-slate-400">https://businesspad.com/dashboard</span>
            </div>
            <div className="w-12"></div>
          </div>

          {/* Large Image Asset */}
          <div className="relative rounded-xl overflow-hidden aspect-[16/9] bg-slate-950 group">
            <img
              src={dashboardImg}
              alt="Business PAD Smart Dashboard illustration"
              className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-700 opacity-90"
              referrerPolicy="no-referrer"
            />
            
            {/* Ambient glowing effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none"></div>

            {/* Play Button Overlay on hover */}
            <div className="absolute inset-0 flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsVideoModalOpen(true);
                }}
                className="pointer-events-auto flex items-center space-x-3 rtl:space-x-reverse bg-slate-900/90 text-slate-100 border border-slate-700/80 px-6 py-3 rounded-full font-bold shadow-xl hover:bg-slate-800 hover:scale-105 active:scale-95 transition-all duration-200"
              >
                <PlayCircle className="w-6 h-6 text-emerald-400" />
                <span className="text-sm">{t.hero.ctaVideo}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Floating Metrics Counter under dashboard */}
        <div className="max-w-4xl mx-auto mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            { metric: "10x", label: lang === "en" ? "Faster Invoicing" : "إصدار فواتير أسرع" },
            { metric: "99.4%", label: lang === "en" ? "Search Accuracy" : "دقة البحث الدلالي" },
            { metric: "$14K+", label: lang === "en" ? "Avg. Monthly Saved" : "متوسط الوفر الشهري" },
            { metric: "SOC 2", label: lang === "en" ? "Enterprise Encrypted" : "تشفير وحماية المؤسسات" }
          ].map((m, i) => (
            <div key={i} className="p-4 rounded-xl bg-slate-900/50 border border-slate-850/80 backdrop-blur-sm shadow-lg hover:border-slate-800 transition-all duration-200">
              <div className="text-xl sm:text-2xl font-black text-emerald-400 mb-0.5">{m.metric}</div>
              <div className="text-[11px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider">{m.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal Overlay */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in" id="video-modal">
          <div className="relative w-full max-w-4xl bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-800">
            {/* Modal Head */}
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <h3 className="text-white font-bold text-base sm:text-lg flex items-center space-x-2 rtl:space-x-reverse">
                <Monitor className="w-5 h-5 text-blue-400" />
                <span>Business PAD - {lang === "en" ? "Platform Tour" : "جولة تعريفية بالمنصة"}</span>
              </h3>
              <button
                onClick={() => setIsVideoModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
                id="close-video-modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Simulated High-Fidelity Product Tour Video Player */}
            <div className="aspect-video bg-slate-950 relative flex flex-col items-center justify-center p-6 text-center">
              {/* Abstract dashboard placeholder or embed */}
              <div className="absolute inset-0 opacity-40 mix-blend-overlay pointer-events-none">
                <img
                  src={dashboardImg}
                  alt="Background"
                  className="w-full h-full object-cover blur-[2px]"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Simulated interactive interactive visual video demo */}
              <div className="relative z-10 max-w-md p-6 rounded-2xl bg-slate-900/90 border border-slate-800/80 shadow-2xl">
                <div className="w-16 h-16 rounded-full bg-blue-500/20 border-2 border-blue-500 text-blue-400 flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <Play className="w-8 h-8 fill-current" />
                </div>
                <h4 className="text-white font-bold text-lg mb-2">
                  {lang === "en" ? "Ready to see Business PAD in action?" : "جاهز لمشاهدة منصة Business PAD واقعياً؟"}
                </h4>
                <p className="text-slate-400 text-xs sm:text-sm mb-6 leading-relaxed">
                  {lang === "en"
                    ? "Our fully-featured demonstration shows how to generate bilingual agreements, track custom CRM milestones, and leverage AI to summarize board meetings."
                    : "يستعرض لك هذا العرض التوضيحي كيفية صياغة العقود ثنائية اللغة، تتبع صفقات المبيعات، وتلخيص قرارات الاجتماعات بالذكاء الاصطناعي."}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href="https://gai-launch-pad-suite.vercel.app/login"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-blue-500 transition-colors"
                  >
                    {lang === "en" ? "Get Started Free" : "ابدأ تجربتك المجانية"}
                  </a>
                  <button
                    onClick={() => setIsVideoModalOpen(false)}
                    className="bg-slate-800 text-slate-300 px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-slate-700 hover:text-white transition-colors"
                  >
                    {lang === "en" ? "Close Preview" : "إغلاق العرض"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
