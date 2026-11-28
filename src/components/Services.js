import React from 'react';
import { motion } from 'framer-motion';
import { AcrylicResinSculpture } from './ArtisticVisuals';
import { DOMAIN_PROOFS } from '../data/swiftscaleData';

export default function Services() {
  return (
    <div className="max-w-7xl mx-auto px-4 space-y-16 py-6">
      {/* SECTION 2 — ASYMMETRICAL GLOBAL METRICS & VALIDATION */}
      <section className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
          {/* Big Hero Velocity Card (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="md:col-span-4 bg-[#0F121C] text-white rounded-[36px] p-7 border border-white/10 shadow-tactile relative overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-brand-sunset/30 rounded-full blur-2xl pointer-events-none" />
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono font-bold text-brand-peach uppercase tracking-widest">
                  03 / VELOCITY
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-brand-sunset/20 text-brand-sunset text-[10px] font-mono font-bold border border-brand-sunset/30">
                  FLAGSHIP FACTOR
                </span>
              </div>
              <div className="text-6xl lg:text-7xl font-black text-brand-amber tracking-tighter my-2">
                10x
              </div>
              <h3 className="text-lg font-bold text-white mt-1">
                Faster Release Cycles with Autonomous AI QA
              </h3>
            </div>
            <p className="text-xs text-white/60 font-mono mt-6 pt-4 border-t border-white/10">
              Replaces flaky manual regressions with self-healing agents.
            </p>
          </motion.div>

          {/* 5 Irregular Bento Cards (8 cols) */}
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05, duration: 0.45 }}
              className="bg-white rounded-[28px] p-5 border border-white shadow-clay flex flex-col justify-between hover:-translate-y-1 transition-transform"
            >
              <span className="text-[10px] font-mono font-bold text-brand-sunset uppercase">01 / TRACK</span>
              <div className="my-2 text-4xl font-extrabold text-slate-900 tracking-tight">
                8+ <span className="text-brand-sunset text-base font-bold">Yrs</span>
              </div>
              <p className="text-xs text-slate-600 font-medium">Enterprise Engineering &amp; SDET Leadership</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.45 }}
              className="bg-white rounded-[28px] p-5 border border-white shadow-clay flex flex-col justify-between hover:-translate-y-1 transition-transform"
            >
              <span className="text-[10px] font-mono font-bold text-brand-blue uppercase">02 / REACH</span>
              <div className="my-2 text-2xl font-extrabold text-slate-900 tracking-tight pt-1">US, UK &amp; IN</div>
              <p className="text-xs text-slate-600 font-medium">Active Client Delivery Across Time Zones</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.45 }}
              className="bg-white rounded-[28px] p-5 border border-white shadow-clay flex flex-col justify-between hover:-translate-y-1 transition-transform"
            >
              <span className="text-[10px] font-mono font-bold text-brand-blue uppercase">04 / RELIABILITY</span>
              <div className="my-2 text-4xl font-extrabold text-slate-900 tracking-tight">99.9%</div>
              <p className="text-xs text-slate-600 font-medium">Production Cloud &amp; Trading Systems Uptime</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.45 }}
              className="bg-white rounded-[28px] p-5 border border-white shadow-clay flex flex-col justify-between hover:-translate-y-1 transition-transform"
            >
              <span className="text-[10px] font-mono font-bold text-brand-sunset uppercase">05 / TALENT</span>
              <div className="my-2 text-4xl font-extrabold text-slate-900 tracking-tight">100%</div>
              <p className="text-xs text-slate-600 font-medium">Senior Team: Zero Juniors Assigned to Code</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.45 }}
              className="sm:col-span-2 bg-[#FFECE1] rounded-[28px] p-5 border-2 border-[#FFD2B8] shadow-sm flex items-center justify-between gap-4"
            >
              <div>
                <span className="text-[10px] font-mono font-bold text-brand-sunset uppercase">06 / SCOPE</span>
                <div className="text-4xl font-extrabold text-brand-sunset tracking-tight my-1">360°</div>
                <p className="text-xs text-slate-800 font-medium">Web, Mobile, AI/LLM, Cloud &amp; Automation</p>
              </div>
              <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-white/80 items-center justify-center text-brand-sunset font-bold shadow-sm">
                <span className="material-symbols-outlined text-2xl">all_inclusive</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Domain Proofs Irregular Pill Bar */}
        <div className="bg-white/85 backdrop-blur-md rounded-[28px] p-4 sm:p-5 border border-white shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="w-2 h-2 rounded-full bg-brand-sunset" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700">
              Domain Proofs:
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {DOMAIN_PROOFS.map((domain) => (
              <span
                key={domain}
                className="px-3.5 py-1.5 rounded-full bg-[#EFEBFD] hover:bg-violet-200 transition-colors text-slate-800 font-semibold text-xs border border-violet-100"
              >
                {domain}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — WHO WE ARE (ASYMMETRICAL ARCHITECTURAL BLUEPRINT) */}
      <section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Dominant Architectural Anchor (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 bg-[#0F121C] text-white rounded-[40px] p-8 md:p-10 border border-white/10 shadow-tactile flex flex-col justify-between relative overflow-hidden grid-paper"
          >
            <div className="space-y-4 relative z-10">
              <div className="inline-flex items-center gap-2 text-brand-peach font-mono text-xs font-bold uppercase tracking-wider bg-white/10 px-3.5 py-1 rounded-full border border-white/15">
                <span className="w-2 h-2 rounded-full bg-brand-sunset animate-ping" />
                <span>Architectural Rigor</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Not Just an Agency.
                <br />
                <span className="text-brand-amber font-newsreader italic font-normal">An AI Product</span> &amp; Engineering Powerhouse.
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Founded in Pune, India, SwiftScale Software bridges deep enterprise engineering with applied Agentic AI. Unlike traditional outsourcing shops, we build and operate our own live AI products in production—bringing the exact same architectural rigor, speed, and ownership to every US, UK, and global client engagement.
              </p>
            </div>

            {/* Bespoke Sculpted Amber Resin & Frosted Glass Artwork */}
            <div className="mt-8 aspect-[16/10]">
              <AcrylicResinSculpture />
            </div>
          </motion.div>

          {/* Right Staggered 3 Pillars (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-8 rounded-[36px] bg-white border border-white shadow-clay hover:shadow-lg transition-all group flex flex-col sm:flex-row items-start gap-6"
            >
              <div className="w-16 h-16 rounded-2xl bg-amber-100 flex-shrink-0 flex items-center justify-center text-amber-900 font-extrabold text-2xl group-hover:bg-brand-amber group-hover:text-white transition-colors shadow-sm">
                01
              </div>
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-extrabold text-slate-950">Product-Grade Mindset</h3>
                  <span className="text-[10px] font-mono font-bold uppercase text-brand-sunset bg-orange-50 px-2.5 py-0.5 rounded-full">
                    Zero Tech Debt
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We build software we'd stake our own company on—because we do. Every architectural decision, CI/CD pipeline, and database schema is designed for multi-year production resilience, zero tech-debt spirals, and enterprise governance.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="p-8 rounded-[36px] bg-[#F4F1FE] border-2 border-violet-200/80 shadow-clay hover:shadow-lg transition-all group flex flex-col sm:flex-row items-start gap-6"
            >
              <div className="w-16 h-16 rounded-2xl bg-violet-200 flex-shrink-0 flex items-center justify-center text-brand-blue font-extrabold text-2xl group-hover:bg-brand-blue group-hover:text-white transition-colors shadow-sm">
                02
              </div>
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-extrabold text-slate-950">Every Stack, One Senior Roof</h3>
                  <span className="text-[10px] font-mono font-bold uppercase text-brand-blue bg-blue-50 px-2.5 py-0.5 rounded-full">
                    Full Ownership
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  From React, Next.js, and React Native to Python, Java, C#/.NET, Go, Node.js, AWS, Kubernetes, and Multi-LLM AI agents. You work exclusively with high-conviction senior engineers who own problem-solving end to end.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="p-8 rounded-[36px] bg-[#141724] text-white border border-white/10 shadow-tactile hover:shadow-xl transition-all group flex flex-col sm:flex-row items-start gap-6"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex-shrink-0 flex items-center justify-center text-brand-peach font-extrabold text-2xl group-hover:bg-brand-sunset group-hover:text-white transition-colors shadow-sm">
                03
              </div>
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-extrabold text-white">US &amp; UK Time-Zone Aligned</h3>
                  <span className="text-[10px] font-mono font-bold uppercase text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                    Continuous Handshake
                  </span>
                </div>
                <p className="text-sm text-white/70 leading-relaxed">
                  Async-first documentation, daily Slack/Teams visibility, and guaranteed overlapping standup windows. We eliminate friction with immediate responsiveness during your operational business hours.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
