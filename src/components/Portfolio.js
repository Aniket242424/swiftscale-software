import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { COMPANY, QRAFT_CAPABILITIES } from '../data/swiftscaleData';

export default function Portfolio() {
  return (
    <div id="products" className="max-w-7xl mx-auto px-4 space-y-16 py-6">
      {/* SECTION 4 — FLAGSHIP PRODUCT: QRAFTAI SPOTLIGHT */}
      <section className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-[#0D0F18] via-[#161928] to-[#1E1736] rounded-[42px] p-8 md:p-14 text-white border border-white/15 shadow-clay-dark relative overflow-hidden"
        >
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-brand-sunset/25 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute left-1/3 -top-20 w-80 h-80 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 relative z-10">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-brand-peach font-mono text-xs font-bold border border-white/10">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-sunset animate-pulse" />
                <span>Flagship In-House Product · Live at qa.swiftscalesoftware.com</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                QraftAI — Stop Writing Tests. Hire an AI Agent.{' '}
                <span className="text-brand-amber font-newsreader italic font-normal">Ship 10x Faster.</span>
              </h2>

              <p className="text-base text-white/80 leading-relaxed max-w-2xl">
                Built end-to-end by SwiftScale Software, QraftAI is an autonomous AI QA agent—not a brittle record-and-playback script tool. Assign a dedicated agent to your web or mobile app: it learns your product flows, ingests Jira tickets, writes comprehensive test suites, and executes live on every PR across real browsers and mobile devices.
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap gap-3.5 flex-shrink-0">
              <a
                href={COMPANY.qraftUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shadow-tactile-sunset inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-brand-sunset hover:bg-[#EE4E0E] text-white text-sm font-bold transition-all"
              >
                <span>Try QraftAI Live</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </a>
              <a
                href={COMPANY.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-bold border border-white/20 transition-colors backdrop-blur-md"
              >
                <span>Book a Live Demo</span>
                <span className="material-symbols-outlined text-[18px]">event</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Asymmetrical 4 Capabilities (3 + Full-Width Banner) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {QRAFT_CAPABILITIES.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className="md:col-span-4 p-7 rounded-[32px] bg-white border border-white shadow-clay flex flex-col justify-between hover:-translate-y-1 transition-transform"
            >
              <div>
                <div className={`w-14 h-14 rounded-2xl ${cap.iconBg} flex items-center justify-center mb-5`}>
                  <span className="material-symbols-outlined text-[28px]">{cap.icon}</span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-950 mb-2 leading-snug">{cap.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{cap.desc}</p>
              </div>
              <div className={`mt-6 pt-3 border-t border-slate-100 font-mono text-[11px] font-bold uppercase ${cap.accentColor}`}>
                {cap.tags}
              </div>
            </motion.div>
          ))}

          {/* Feature 4 Full-Width Root Cause Replay Bar */}
          <div className="md:col-span-12 p-6 sm:p-8 rounded-[32px] bg-[#141724] text-white border border-white/10 shadow-tactile flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 border border-emerald-500/30">
                <span className="material-symbols-outlined text-[28px]">videocam</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Instant Root-Cause Replay</h3>
                <p className="text-xs text-white/70 max-w-2xl leading-relaxed mt-0.5">
                  Every failure includes synchronized video replay, full DOM timeline snapshot, console outputs, and network HAR files for zero-friction debugging.
                </p>
              </div>
            </div>
            <span className="font-mono text-xs text-emerald-400 font-bold bg-emerald-950/70 px-4 py-2 rounded-full border border-emerald-500/30 flex-shrink-0">
              Console + HAR + Video Replay
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 6 — SHIPPED WORK: ASYMMETRICAL MAGAZINE BENTO */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-blue bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Proven Track Record
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-2">
              Built. Shipped. Running in Production.
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md font-medium">
            Alongside QraftAI, explore the autonomous trading systems, open-source tools, and enterprise platforms engineered by our core leadership.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* PRODUCT // 01: QraftAI (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 rounded-[38px] bg-white p-8 md:p-10 border border-white shadow-clay flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-bold text-brand-sunset">PRODUCT // 01</span>
                <span className="px-3 py-1 rounded-full bg-orange-100 text-brand-sunset font-mono text-[10px] font-bold">
                  FLAGSHIP SAAS · LIVE
                </span>
              </div>
              <a
                href={COMPANY.qraftUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl lg:text-3xl font-extrabold text-slate-950 group-hover:text-brand-sunset transition-colors inline-flex items-center gap-2"
              >
                QraftAI Autonomous QA Agent
                <span className="material-symbols-outlined text-[22px] opacity-60 group-hover:translate-x-0.5 transition-transform">
                  arrow_outward
                </span>
              </a>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                Enterprise-grade autonomous quality engineering system eliminating flaky tests and slashing manual QA overhead. Real-time reasoning and multi-device cloud execution across Chrome, Safari, Firefox, Edge, iOS, and Android.
              </p>
            </div>

            <div className="mt-8 pt-4 bg-[#F8F6FE] p-5 rounded-3xl border border-violet-100 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-slate-500">Engineered With:</span>
                <div className="flex flex-wrap gap-2 mt-2 font-mono text-xs text-slate-800">
                  {['Node.js', 'Python', 'Playwright', 'Claude', 'GPT-4o', 'AWS'].map((t) => (
                    <span key={t} className="px-3 py-1 rounded-xl bg-white border border-slate-200 shadow-sm font-semibold">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <a
                href={COMPANY.qraftUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono font-bold text-brand-sunset hover:underline whitespace-nowrap"
              >
                Launch Live →
              </a>
            </div>
          </motion.div>

          {/* PRODUCT // 02: Algorithmic Trading Agent (5 Cols - Dark Tactile) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08, duration: 0.5 }}
            className="lg:col-span-5 rounded-[38px] bg-[#10131F] text-white p-8 md:p-10 border border-white/10 shadow-tactile flex flex-col justify-between group grid-paper"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-bold text-brand-peach">PRODUCT // 02</span>
                <span className="px-3 py-1 rounded-full bg-blue-500/20 text-brand-peach font-mono text-[10px] font-bold border border-blue-400/30">
                  FINTECH AGENT · LIVE
                </span>
              </div>
              <a
                href={COMPANY.tradingDashboard}
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl font-extrabold text-white group-hover:text-brand-peach transition-colors inline-flex items-center gap-2"
              >
                Trading Agent
                <span className="material-symbols-outlined text-[20px] opacity-60">arrow_outward</span>
              </a>
              <p className="text-sm text-white/70 mt-3 leading-relaxed">
                Multi-worker algorithmic trading system for Indian markets. Real-time market data, regime detection, and strategy execution—with Upstox broker integration and a 3-lock capital safety gate.
              </p>
            </div>

            <div className="mt-8 pt-4 bg-white/5 p-5 rounded-3xl border border-white/10 space-y-3">
              <div className="flex flex-wrap gap-2 font-mono text-xs text-white">
                {['Python', 'PostgreSQL', 'Redis Cache', 'Upstox API', 'AWS'].map((t) => (
                  <span key={t} className="px-3 py-1 rounded-xl bg-white/10 border border-white/10 font-semibold">
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={COMPANY.tradingDashboard}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-brand-amber hover:underline"
              >
                <span>View live dashboard</span>
                <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              </a>
            </div>
          </motion.div>

          {/* PRODUCT // 03: PixelLens QA Framework (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12, duration: 0.5 }}
            className="lg:col-span-5 rounded-[38px] bg-white p-8 md:p-10 border border-white shadow-clay flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-bold text-violet-700">PRODUCT // 03</span>
                <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-700 font-mono text-[10px] font-bold">
                  OPEN-SOURCE · SHIPPED 2020
                </span>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-950 group-hover:text-violet-600 transition-colors">
                PixelLens QA Framework
              </h3>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                Open-source pixel-precise visual regression engine built in 2020—years before generative AI flooded the market. C# + SpecFlow + Selenium BDD orchestration across viewports.
              </p>
            </div>

            <div className="mt-8 pt-4 bg-[#F8F6FE] p-5 rounded-3xl border border-violet-100 space-y-3">
              <div className="flex flex-wrap gap-2 font-mono text-xs text-slate-800">
                {['C# .NET', 'SpecFlow', 'Selenium Grid', 'BDD'].map((t) => (
                  <span key={t} className="px-3 py-1 rounded-xl bg-white border border-slate-200 shadow-sm font-semibold">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono font-bold text-violet-700">
                <a href={COMPANY.githubPixelLens} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  View on GitHub →
                </a>
                <a href={COMPANY.pixelLensDemo} target="_blank" rel="noopener noreferrer" className="hover:underline text-brand-sunset">
                  Watch demo →
                </a>
              </div>
            </div>
          </motion.div>

          {/* PLATFORM // 04: US & UK Enterprise Platforms (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16, duration: 0.5 }}
            className="lg:col-span-7 rounded-[38px] bg-white p-8 md:p-10 border border-white shadow-clay flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-bold text-brand-blue">PLATFORM // 04</span>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-mono text-[10px] font-bold">
                  GLOBAL ENTERPRISE · ACTIVE
                </span>
              </div>
              <h3 className="text-2xl lg:text-3xl font-extrabold text-slate-950 group-hover:text-brand-blue transition-colors">
                US &amp; UK Enterprise &amp; Client Platforms
              </h3>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                Production full-stack web and mobile systems shipped for ambitious startups and businesses—from quantitative trading portals and RAG copilots to responsive storefronts like Mama Bhelwale deployed in 2 weeks.
              </p>
            </div>

            <div className="mt-8 pt-4 bg-[#F8F6FE] p-5 rounded-3xl border border-violet-100 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="flex flex-wrap gap-2 font-mono text-xs text-slate-800">
                {['React', 'Next.js', 'TypeScript', 'React Native', 'AWS', 'Terraform'].map((t) => (
                  <span key={t} className="px-3 py-1 rounded-xl bg-white border border-slate-200 shadow-sm font-semibold">
                    {t}
                  </span>
                ))}
              </div>
              <Link
                to="/products"
                className="text-xs font-mono font-bold text-brand-blue hover:underline whitespace-nowrap"
              >
                Explore Portfolio →
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
