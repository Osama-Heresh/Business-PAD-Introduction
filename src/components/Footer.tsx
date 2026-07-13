/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, Linkedin, Twitter, GitBranch, Youtube, ArrowUp } from "lucide-react";
import { TranslationSchema } from "../types";
import { Language } from "../translations";

interface FooterProps {
  lang: Language;
  t: TranslationSchema;
}

export default function Footer({ lang, t }: FooterProps) {
  const socialIcons = [
    <Linkedin className="w-4 h-4" />,
    <Twitter className="w-4 h-4" />,
    <GitBranch className="w-4 h-4" />,
    <Youtube className="w-4 h-4" />
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#070C19] text-slate-400 py-16 border-t border-slate-900/80 relative select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Grid Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 border-b border-slate-900 pb-12 mb-12">
          {/* Column 1: Brand details (Col span 2) */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2.5 rtl:space-x-reverse mb-5">
              <div className="w-9 h-9 rounded-xl bg-slate-900/80 flex items-center justify-center border border-slate-800 shadow-md">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="font-sans font-bold text-xl text-white tracking-tight">
                Business <span className="text-emerald-400 font-extrabold">PAD</span>
              </span>
            </div>
            
            <p className="font-sans text-xs sm:text-sm leading-relaxed mb-6 text-slate-400 max-w-sm">
              {t.footer.tagline}
            </p>

            {/* Social media circle row */}
            <div className="flex space-x-3.5 rtl:space-x-reverse">
              {socialIcons.map((ico, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-8.5 h-8.5 rounded-lg bg-slate-850 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-all"
                  id={`footer-social-link-${idx}`}
                >
                  {ico}
                </a>
              ))}
            </div>
          </div>

          {/* Columns 2-4: Translation Links columns */}
          {t.footer.columns.map((col, idx) => (
            <div key={idx}>
              <h4 className="font-sans font-bold text-white text-xs sm:text-sm uppercase tracking-wider mb-5">
                {col.title}
              </h4>
              <ul className="space-y-3.5 text-xs sm:text-sm">
                {col.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <a
                      href={link.href}
                      className="hover:text-white transition-colors duration-150"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom copyright area */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="font-sans text-xs text-slate-500">
            {t.footer.rights}
          </p>

          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            {/* Language status indicator badge */}
            <span className="text-xs bg-slate-850 border border-slate-800 px-3.5 py-1.5 rounded-lg font-semibold text-slate-400 uppercase tracking-widest select-none">
              {lang === "en" ? "LANG: ENGLISH (LTR)" : "اللغة: العربية (RTL)"}
            </span>

            {/* Scroll back to top link */}
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-850 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-all cursor-pointer"
              title="Scroll to Top"
              id="scroll-top-btn"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
