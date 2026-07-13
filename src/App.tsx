/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { translations, Language } from "./translations";

// Component imports
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Problems from "./components/Problems";
import Comparison from "./components/Comparison";
import Features from "./components/Features";
import TemplateLibrary from "./components/TemplateLibrary";
import AIBenefits from "./components/AIBenefits";
import Statistics from "./components/Statistics";
import ROICalculator from "./components/ROICalculator";
import ManpowerSavings from "./components/ManpowerSavings";
import Benefits from "./components/Benefits";
import Industries from "./components/Industries";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Pricing from "./components/Pricing";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  const [lang, setLang] = useState<Language>("en");

  // Sync document text direction and lang attribute on state change
  useEffect(() => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  const t = translations[lang];

  return (
    <div className={`min-h-screen bg-[#0F172A] text-slate-100 ${lang === "ar" ? "font-sans" : "font-sans"}`}>
      {/* Navigation Header */}
      <Navigation lang={lang} setLang={setLang} t={t} />

      {/* Main Sections Content */}
      <main>
        {/* Hero Section */}
        <Hero lang={lang} t={t} />

        {/* Corporate Friction/Problems Section */}
        <Problems lang={lang} t={t} />

        {/* Before vs After Comparison Section */}
        <Comparison lang={lang} t={t} />

        {/* Bento Grid Features Grid */}
        <Features lang={lang} t={t} />

        {/* 15 specialized categories template list */}
        <TemplateLibrary lang={lang} t={t} />

        {/* Cognitive AI intelligence workflows */}
        <AIBenefits lang={lang} t={t} />

        {/* Metrics/Statistics Counter Section */}
        <Statistics lang={lang} t={t} />

        {/* Interactive ROI Calculator Section */}
        <ROICalculator lang={lang} t={t} />

        {/* Manpower size-based reclaiming modules */}
        <ManpowerSavings lang={lang} t={t} />

        {/* 14 Core Strategic Advantages */}
        <Benefits lang={lang} t={t} />

        {/* Supported Industries & Special Case Card */}
        <Industries lang={lang} t={t} />

        {/* Customer reviews and feedback slider */}
        <Testimonials lang={lang} t={t} />

        {/* 15 Detailed Accordion FAQ Items */}
        <FAQ lang={lang} t={t} />

        {/* 3 Premium SaaS Subscription Cards */}
        <Pricing lang={lang} t={t} />

        {/* Bottom Call To Action Banner */}
        <CTA lang={lang} t={t} />
      </main>

      {/* Footer Area Links & Copyright */}
      <Footer lang={lang} t={t} />
    </div>
  );
}

