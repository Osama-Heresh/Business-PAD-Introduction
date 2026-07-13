/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight, User } from "lucide-react";
import { TranslationSchema } from "../types";
import { Language } from "../translations";

interface TestimonialsProps {
  lang: Language;
  t: TranslationSchema;
}

export default function Testimonials({ lang, t }: TestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  // High-quality public face photos to make these SaaS testimonials feel incredibly premium, human, and professional
  const photos = [
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150&h=150", // Executive Man
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150&h=150", // Executive Woman
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150&h=150", // COO Man
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150", // Executive Middle-Eastern Man
    "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150&h=150"  // CFO Woman
  ];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? t.testimonials.items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === t.testimonials.items.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-20 bg-[#0F172A] border-t border-slate-800/80 text-white relative overflow-hidden scroll-mt-20">
      {/* Background radial accent */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-35">
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-3xl"></div>
        <div className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] rounded-full bg-emerald-500/5 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Head */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4 border border-blue-500/20">
            <span>{lang === "en" ? "Enterprise Trust" : "آراء وتجارب شركائنا"}</span>
          </div>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight mb-4">
            {t.testimonials.title}
          </h2>
          <p className="font-sans text-slate-400 text-base sm:text-lg leading-relaxed">
            {t.testimonials.subtitle}
          </p>
        </div>

        {/* Testimonial Active Display with slide animations */}
        <div className="max-w-4xl mx-auto bg-slate-850/60 p-6 sm:p-12 rounded-3xl border border-slate-800 relative shadow-2xl">
          {/* Big quotation mark decoration */}
          <div className="absolute top-6 right-8 text-slate-800 opacity-20 pointer-events-none rtl:left-8 rtl:right-auto">
            <Quote className="w-20 h-20 fill-current" />
          </div>

          <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-8">
            {/* Customer Avatar photo with elegant frame */}
            <div className="shrink-0 text-center">
              <div className="relative inline-block">
                <img
                  src={photos[activeIndex] || "https://picsum.photos/seed/face/150/150"}
                  alt={t.testimonials.items[activeIndex].name}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-emerald-500 shadow-lg shadow-emerald-500/10"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-slate-950 p-1.5 rounded-lg shadow-md border border-slate-900 rtl:-left-2 rtl:-right-auto">
                  <Star className="w-4 h-4 fill-current" />
                </div>
              </div>
            </div>

            {/* Quote details */}
            <div className="text-center md:text-left rtl:md:text-right flex-1">
              {/* Star Rating row */}
              <div className="flex justify-center md:justify-start space-x-1 rtl:space-x-reverse mb-4 text-emerald-400">
                {Array.from({ length: t.testimonials.items[activeIndex].rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>

              {/* Quote text */}
              <blockquote className="font-sans text-base sm:text-lg text-slate-200 leading-relaxed mb-6 italic">
                "{t.testimonials.items[activeIndex].quote}"
              </blockquote>

              {/* Author metadata */}
              <div>
                <h4 className="font-sans font-extrabold text-white text-base sm:text-lg">
                  {t.testimonials.items[activeIndex].name}
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 font-semibold">
                  {t.testimonials.items[activeIndex].role} —{" "}
                  <span className="text-emerald-400">{t.testimonials.items[activeIndex].company}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Slider controls button row */}
          <div className="flex justify-end space-x-2 rtl:space-x-reverse mt-8 border-t border-slate-800/80 pt-6">
            <button
              onClick={handlePrev}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-all cursor-pointer"
              id="testimonial-prev-btn"
            >
              {lang === "en" ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
            </button>
            <button
              onClick={handleNext}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-all cursor-pointer"
              id="testimonial-next-btn"
            >
              {lang === "en" ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Small Slider Dots Indicator */}
        <div className="flex justify-center space-x-1.5 rtl:space-x-reverse mt-6">
          {t.testimonials.items.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                activeIndex === idx ? "bg-emerald-400 w-6" : "bg-slate-750"
              }`}
              id={`testimonial-dot-${idx}`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
}
