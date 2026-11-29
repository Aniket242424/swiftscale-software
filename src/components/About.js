import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY } from '../data/swiftscaleData';

export default function About() {
  return (
    <div id="about" className="max-w-7xl mx-auto px-4 space-y-8 py-4">
      {/* FOUNDERS PREVIEW */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-blue bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Leadership
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-2">
              Founded by Practitioners.
            </h2>
          </div>
          <Link
            to="/about"
            className="font-mono text-xs text-brand-blue font-bold hover:underline inline-flex items-center gap-1"
          >
            <span>Read About &amp; Founders</span>
            <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-[28px] bg-white border border-white shadow-clay flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-brand-sunset font-bold uppercase bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                  Co-Founder &amp; Engineering Lead
                </span>
                <a
                  href={COMPANY.linkedin}
                  rel="noreferrer"
                  target="_blank"
                  aria-label="SwiftScale LinkedIn"
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-brand-blue hover:text-white flex items-center justify-center text-slate-600 transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">share</span>
                </a>
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-slate-950">Soubhik Das</h3>
                <p className="font-mono text-xs text-brand-blue font-bold mt-0.5">
                  8+ Yrs Enterprise SDET, AI &amp; Cloud Architecture
                </p>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Senior automation architect and creator of QraftAI, Secure Code Coach, and SwiftScale&apos;s autonomous AI systems. Leads technical architecture, Playwright/Selenium automation, backend engineering, and client quality delivery.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 font-mono text-xs text-slate-700 flex flex-wrap items-center justify-between gap-2">
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-1.5 hover:text-brand-sunset font-semibold">
                <span className="material-symbols-outlined text-[16px] text-brand-blue">mail</span>
                <span>{COMPANY.email}</span>
              </a>
              <span className="text-[10px] font-bold uppercase text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                Direct Technical Oversight
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 rounded-[28px] bg-[#FAF8FF] border border-violet-200 shadow-clay flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-brand-blue font-bold uppercase bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                  Co-Founder
                </span>
                <a
                  href={COMPANY.linkedin}
                  rel="noreferrer"
                  target="_blank"
                  aria-label="SwiftScale LinkedIn"
                  className="w-8 h-8 rounded-full bg-white hover:bg-brand-blue hover:text-white flex items-center justify-center text-slate-600 transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">share</span>
                </a>
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-slate-950">Omkar</h3>
                <p className="font-mono text-xs text-brand-sunset font-bold mt-0.5">
                  Product Strategy &amp; Client Operations
                </p>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Drives product direction, client onboarding, delivery timelines, and cross-border operations across our US, UK, and Indian partnerships.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-violet-200 font-mono text-xs text-slate-700 flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px] text-brand-sunset">handshake</span>
              <span className="font-semibold">US &amp; UK Client Operations</span>
            </div>
          </div>
        </div>
      </section>

      {/* CAREERS BANNER */}
      <section>
        <div className="rounded-[28px] bg-gradient-to-r from-violet-200 via-pink-100 to-amber-100 p-6 sm:p-8 border border-white shadow-clay flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block font-mono text-[11px] font-bold text-brand-sunset uppercase tracking-wider bg-white/80 px-3 py-1 rounded-full border border-orange-200">
              Now Hiring · Pune HQ
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
              Build QraftAI &amp; Global Software With Us.
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 font-medium">
              Open roles for Senior Test Automation (Selenium / Java / Playwright), Full-Stack Engineers, AI Builders, and Cloud DevOps.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <Link
              to="/careers"
              className="px-6 py-3 rounded-full bg-white text-slate-900 text-xs sm:text-sm font-bold shadow-sm hover:bg-slate-50 transition-colors"
            >
              View Open Roles
            </Link>
            <Link
              to="/careers#apply-fast-track"
              className="shadow-tactile-sunset px-6 py-3 rounded-full bg-brand-sunset text-white text-xs sm:text-sm font-bold hover:bg-[#EE4E0E] transition-colors"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
