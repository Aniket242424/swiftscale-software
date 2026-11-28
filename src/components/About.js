import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { COMPANY } from '../data/swiftscaleData';

export default function About() {
  return (
    <div id="about" className="max-w-7xl mx-auto px-4 space-y-12 py-6">
      {/* SECTION 11 — FOUNDERS & LEADERSHIP PREVIEW (7:5 SPLIT) */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-blue bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">
              Leadership
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-2">
              Engineers at the Helm.
            </h2>
          </div>
          <Link
            to="/about"
            className="font-mono text-xs text-brand-blue font-bold hover:underline inline-flex items-center gap-1.5"
          >
            <span>Read our full founder story</span>
            <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Soubhik Das (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 p-8 md:p-11 rounded-[40px] bg-white border border-white shadow-clay flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-brand-sunset font-bold uppercase bg-orange-50 px-3.5 py-1.5 rounded-full border border-orange-200">
                  Co-Founder &amp; Chief Architect
                </span>
                <a
                  href={COMPANY.linkedin}
                  rel="noreferrer"
                  target="_blank"
                  aria-label="SwiftScale LinkedIn"
                  className="w-9 h-9 rounded-full bg-slate-100 hover:bg-brand-blue hover:text-white flex items-center justify-center text-slate-600 transition-colors shadow-sm"
                >
                  <span className="material-symbols-outlined text-[18px]">share</span>
                </a>
              </div>

              <div>
                <h3 className="text-3xl font-extrabold text-slate-950">Soubhik Das</h3>
                <p className="font-mono text-xs text-brand-blue font-bold mt-1">
                  Engineering, Agentic AI &amp; SDET Systems
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                8+ years of enterprise engineering leadership across multi-region cloud backends, SDET frameworks, and autonomous LLM agent development. Architect and creator of QraftAI and PixelLens. Direct technical oversight on all client architectures.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 font-mono text-xs text-slate-700 flex flex-wrap items-center justify-between gap-2">
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2 hover:text-brand-sunset">
                <span className="material-symbols-outlined text-[17px] text-brand-blue">mail</span>
                <span className="font-semibold">{COMPANY.email}</span>
              </a>
              <span className="text-[10px] font-mono font-bold uppercase text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Direct Oversight
              </span>
            </div>
          </motion.div>

          {/* Omkar (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="lg:col-span-5 p-8 md:p-11 rounded-[40px] bg-[#FAF8FF] border-2 border-violet-200/80 shadow-clay flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-brand-blue font-bold uppercase bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200">
                  Co-Founder
                </span>
                <a
                  href={COMPANY.linkedin}
                  rel="noreferrer"
                  target="_blank"
                  aria-label="SwiftScale LinkedIn"
                  className="w-9 h-9 rounded-full bg-white hover:bg-brand-blue hover:text-white flex items-center justify-center text-slate-600 transition-colors shadow-sm"
                >
                  <span className="material-symbols-outlined text-[18px]">share</span>
                </a>
              </div>

              <div>
                <h3 className="text-3xl font-extrabold text-slate-950">Omkar</h3>
                <p className="font-mono text-xs text-brand-sunset font-bold mt-1">
                  Product, Strategy &amp; Global Operations
                </p>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                Leads product strategy, international client alignment, and operations across US, UK, and global client delivery pods. Champions async clarity, sprint accountability, and product discovery.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-violet-200 font-mono text-xs text-slate-700 flex items-center gap-2">
              <span className="material-symbols-outlined text-[17px] text-brand-sunset">handshake</span>
              <span className="font-semibold">Client Success &amp; Delivery Management</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 11B — CAREERS BANNER */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="rounded-[40px] bg-gradient-to-r from-violet-200 via-pink-100 to-amber-100 p-8 md:p-12 border border-white shadow-clay flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-brand-sunset uppercase tracking-wider bg-white/80 px-3.5 py-1 rounded-full border border-orange-200">
              <span className="w-2 h-2 rounded-full bg-brand-sunset animate-pulse" />
              <span>We Are Hiring Engineers in Pune</span>
            </div>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 leading-tight">
              Build AI Agents &amp; Global Software With Us.
            </h3>
            <p className="text-sm text-slate-700 font-medium">
              Are you a high-conviction full-stack engineer, SDET lead, or AI/ML architect? Work on proprietary products like QraftAI and high-impact US/UK client systems.
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3.5 flex-shrink-0">
            <Link
              to="/careers"
              className="px-7 py-4 rounded-full bg-white text-slate-900 text-sm font-bold shadow-sm hover:bg-slate-50 transition-colors"
            >
              View Pune Openings
            </Link>
            <Link
              to="/careers#apply-fast-track"
              className="shadow-tactile-sunset px-7 py-4 rounded-full bg-brand-sunset text-white text-sm font-bold transition-all hover:bg-[#EE4E0E]"
            >
              Direct Apply
            </Link>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
