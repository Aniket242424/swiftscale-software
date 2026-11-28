import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import QraftVideoShowcase from './QraftVideoShowcase';
import { COMPANY, QRAFT_CAPABILITIES } from '../data/swiftscaleData';

export default function Portfolio() {
  return (
    <div id="products" className="max-w-7xl mx-auto px-4 space-y-8 py-4">
      {/* FLAGSHIP PRODUCT: QRAFTAI SPOTLIGHT */}
      <section className="space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-br from-[#0D0F18] via-[#151829] to-[#1E1736] rounded-[30px] p-5 sm:p-8 text-white border border-white/15 shadow-clay-dark relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative z-10">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-brand-peach font-mono text-[11px] font-bold border border-white/10">
                <span>Flagship Product · qa.swiftscalesoftware.com</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-[1.15]">
                QraftAI — Stop Writing Tests. Hire an AI Agent.{' '}
                <span className="text-brand-amber font-newsreader italic font-normal">Ship 10x Faster.</span>
              </h2>

              <p className="text-sm text-white/80 leading-relaxed">
                Assign a dedicated AI agent to your product. It learns your workflows from your app and Jira tickets, generates resilient tests, and executes them live across every major browser and mobile device.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={COMPANY.qraftUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shadow-tactile-sunset inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-sunset hover:bg-[#EE4E0E] text-white text-sm font-bold transition-all"
                >
                  <span>Try QraftAI Live</span>
                  <span className="material-symbols-outlined text-[17px]">arrow_forward</span>
                </a>
                <a
                  href={COMPANY.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-bold border border-white/20 transition-colors"
                >
                  <span>Book Demo</span>
                  <span className="material-symbols-outlined text-[17px]">event</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <QraftVideoShowcase />
            </div>
          </div>
        </motion.div>

        {/* 3 Capabilities */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {QRAFT_CAPABILITIES.map((cap) => (
            <div
              key={cap.title}
              className="p-6 rounded-[24px] bg-white border border-white shadow-clay flex flex-col justify-between hover:-translate-y-1 transition-transform"
            >
              <div>
                <div className={`w-11 h-11 rounded-xl ${cap.iconBg} flex items-center justify-center mb-4`}>
                  <span className="material-symbols-outlined text-[24px]">{cap.icon}</span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-950 mb-1.5">{cap.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{cap.desc}</p>
              </div>
              <div className={`mt-4 pt-3 border-t border-slate-100 font-mono text-[11px] font-bold uppercase ${cap.accentColor}`}>
                {cap.tags}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SHIPPED PRODUCTS & CLIENT WORK */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-blue bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Built &amp; Shipped
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-2">
              In-House Products &amp; Production Work
            </h2>
          </div>
          <Link to="/products" className="text-xs font-mono font-bold text-brand-blue hover:underline">
            Explore Full Portfolio →
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-7 rounded-[26px] bg-white p-6 border border-white shadow-clay flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-bold text-brand-sunset">QraftAI</span>
                <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-brand-sunset font-mono text-[10px] font-bold">
                  FLAGSHIP SAAS
                </span>
              </div>
              <a
                href={COMPANY.qraftUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl sm:text-2xl font-extrabold text-slate-950 group-hover:text-brand-sunset transition-colors inline-flex items-center gap-1.5"
              >
                QraftAI Autonomous QA Agent
                <span className="material-symbols-outlined text-[18px] opacity-60">arrow_outward</span>
              </a>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                AI QA agent executing live tests across Chrome, Firefox, Safari, Edge, iOS, and Android with root-cause video diagnostics and CI integration.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <div className="flex flex-wrap gap-1.5 text-slate-700">
                {['Node.js', 'Python', 'Playwright', 'Claude', 'AWS'].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-[#F3F0FE] font-semibold">{t}</span>
                ))}
              </div>
              <a href={COMPANY.qraftUrl} target="_blank" rel="noopener noreferrer" className="text-brand-sunset font-bold hover:underline">
                Try Live →
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[26px] bg-[#10131F] text-white p-6 border border-white/10 shadow-tactile flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-bold text-brand-peach">Trading Agent</span>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-brand-peach font-mono text-[10px] font-bold">
                  LIVE SYSTEM
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-white">Algorithmic Trading Platform</h3>
              <p className="text-xs sm:text-sm text-white/70 mt-2 leading-relaxed">
                Multi-worker execution system with regime detection, Upstox integration, Redis queues, and a 3-lock safety interlock.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span className="text-white/60">Python · Redis · Postgres · AWS</span>
              <a href={COMPANY.tradingDashboard} target="_blank" rel="noopener noreferrer" className="text-brand-amber font-bold hover:underline">
                Dashboard →
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[26px] bg-white p-6 border border-white shadow-clay flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-bold text-violet-700">PixelLens</span>
                <span className="px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-700 font-mono text-[10px] font-bold">
                  2020 · OPEN SOURCE
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-slate-950">Visual Regression Framework</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                C# + SpecFlow + Selenium visual screenshot comparison engine built with batch processing and diff reporting.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 flex gap-4 font-mono text-xs font-bold text-violet-700">
              <a href={COMPANY.githubPixelLens} target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub →</a>
              <a href={COMPANY.pixelLensDemo} target="_blank" rel="noopener noreferrer" className="text-brand-sunset hover:underline">Demo →</a>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-[26px] bg-white p-6 border border-white shadow-clay flex flex-col justify-between">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-brand-blue">Mama Bhelwale</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-mono text-[10px] font-bold">
                    2-WEEK LAUNCH
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-950">Restaurant Ordering &amp; Menu Site</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  Responsive full-stack storefront with interactive menu showcase, SEO optimization, and online ordering workflow shipped cleanly in two weeks.
                </p>
              </div>
              <div className="sm:w-40 h-28 rounded-2xl overflow-hidden flex-shrink-0 border border-slate-100">
                <img
                  src={`${process.env.PUBLIC_URL}/projects/mama-bhelwale.jpg`}
                  alt="Mama Bhelwale preview"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between font-mono text-xs">
              <span className="text-slate-600">React · Responsive UI · SEO</span>
              <a href={COMPANY.mamaBhelwale} target="_blank" rel="noopener noreferrer" className="text-brand-blue font-bold hover:underline">
                Visit Site →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
