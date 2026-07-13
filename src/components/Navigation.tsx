/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Menu, X, Globe, ExternalLink, ShieldCheck } from "lucide-react";
import { TranslationSchema } from "../types";
import { Language } from "../translations";

interface NavigationProps {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationSchema;
}

export default function Navigation({ lang, setLang, t }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleLanguage = () => {
    setLang(lang === "en" ? "ar" : "en");
  };

  const menuItems = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.features, href: "#features" },
    { label: t.nav.templates, href: "#templates" },
    { label: t.nav.benefits, href: "#benefits" },
    { label: t.nav.roiCalculator, href: "#roi-calculator" },
    { label: t.nav.pricing, href: "#pricing" },
    { label: t.nav.testimonials, href: "#testimonials" },
    { label: t.nav.faq, href: "#faq" }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0F172A]/80 backdrop-blur-md border-b border-slate-800/85 transition-all duration-300 shadow-sm" id="nav-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-slate-900 via-slate-800 to-emerald-500 flex items-center justify-center shadow-md">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
            </div>
            <span className="font-sans font-bold text-2xl tracking-tight text-white">
              Business <span className="text-emerald-400 font-extrabold">PAD</span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1 lg:space-x-1 xl:space-x-2 rtl:space-x-reverse text-sm font-medium text-slate-300">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-2 rounded-lg hover:text-emerald-400 hover:bg-slate-800/50 transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Language Switcher & Auth */}
          <div className="hidden lg:flex items-center space-x-4 rtl:space-x-reverse">
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 border border-slate-700 transition-all duration-200"
              id="lang-switcher-desktop"
            >
              <Globe className="w-4 h-4 text-emerald-400" />
              <span>{lang === "en" ? "العربية" : "English"}</span>
            </button>

            <a
              href="https://gai-launch-pad-suite.vercel.app/login"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm font-semibold text-slate-300 hover:text-emerald-400 transition-colors duration-200"
              id="login-btn-desktop"
            >
              {t.nav.login}
            </a>

            <a
              href="https://gai-launch-pad-suite.vercel.app/login"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 rtl:space-x-reverse bg-emerald-500 text-slate-950 px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-emerald-400 transition-all duration-200 shadow-lg shadow-emerald-500/15 hover:shadow-emerald-500/25 active:scale-95"
              id="demo-btn-desktop"
            >
              <span>{t.nav.requestDemo}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-90" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden space-x-2 rtl:space-x-reverse">
            <button
              onClick={toggleLanguage}
              className="p-2 rounded-lg text-slate-300 hover:bg-slate-800 border border-slate-700"
              id="lang-switcher-mobile"
            >
              <Globe className="w-5 h-5 text-emerald-400" />
            </button>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:bg-slate-800"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-800 bg-[#0F172A]" id="mobile-menu-drawer">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 text-right rtl:text-left">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-3 rounded-xl text-base font-semibold text-slate-300 hover:bg-slate-800/50 hover:text-emerald-400 transition-colors duration-150"
              >
                {item.label}
              </a>
            ))}
            <div className="border-t border-slate-800 pt-3 mt-3 px-4 flex flex-col space-y-3">
              <a
                href="https://gai-launch-pad-suite.vercel.app/login"
                target="_blank"
                rel="noopener noreferrer"
                className="flex justify-center items-center py-3 text-base font-bold text-slate-300 hover:bg-slate-800/50 rounded-xl"
                id="login-btn-mobile"
              >
                {t.nav.login}
              </a>
              <a
                href="https://gai-launch-pad-suite.vercel.app/login"
                target="_blank"
                rel="noopener noreferrer"
                className="flex justify-center items-center space-x-2 bg-emerald-500 text-slate-950 py-3 rounded-xl text-base font-bold hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/10"
                id="demo-btn-mobile"
              >
                <span>{t.nav.requestDemo}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
