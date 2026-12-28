import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar, { TopBar } from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppWidget from '../components/WhatsAppWidget';
import QraftVideoShowcase from '../components/QraftVideoShowcase';
import QraftPricingSection from '../components/QraftPricingSection';
import ProjectBriefDrawer from '../components/ProjectBriefDrawer';
import { SpotlightCard } from '../components/MotionPrimitives';
import { SHIPPED_PORTFOLIO, COMPANY } from '../data/swiftscaleData';

const QRAFT_STEPS = [
  {
    step: '01',
    title: 'Hire Your Agent',
    desc: 'Sign up and we assign a dedicated AI agent to your product—like an SDET joining your team without the setup overhead.',
    tag: 'Day-One Onboarding',
    icon: 'smart_toy',
  },
  {
    step: '02',
    title: 'It Learns Your App',
    desc: 'Reads your application end-to-end—UI, user flows, edge cases, and business logic—in hours instead of weeks.',
    tag: 'App Discovery',
    icon: 'hub',
  },
  {
    step: '03',
    title: 'Connects to Jira & CI',
    desc: 'Plugs directly into Jira, GitHub, GitLab, and Slack so every ticket and pull request triggers accurate coverage.',
    tag: 'Jira & GitHub Sync',
    icon: 'sync_alt',
  },
  {
    step: '04',
    title: 'Writes Your Test Cases',
    desc: 'Generates deterministic test scenarios covering main flows and edge cases teams routinely miss.',
    tag: 'AI Test Authoring',
    icon: 'psychology',
  },
  {
    step: '05',
    title: 'Runs Live Across Browsers & Mobile',
    desc: 'Executes across Chrome, Firefox, Safari, Edge, and real iOS & Android apps with zero manual scripts.',
    tag: 'Web + Mobile Fleet',
    icon: 'devices',
  },
  {
    step: '06',
    title: 'Root-Cause Reports 24/7',
    desc: 'Self-heals changed selectors and reports real failures with video replays, console output, and network traces.',
    tag: 'Continuous QA',
    icon: 'healing',
  },
];

const CATEGORIES = ['All', 'AI & QA', 'DevSecOps', 'MCP & Agents', 'RAG & Systems', '3D & ML'];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects =
    activeCategory === 'All'
      ? SHIPPED_PORTFOLIO
      : SHIPPED_PORTFOLIO.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#121316] text-[#e3e2e6] relative overflow-x-hidden">
      <div className="absolute inset-0 grid-paper pointer-events-none opacity-65" />
      <TopBar theme="dark" />
      <Navbar theme="dark" />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-16 space-y-14 relative z-10">
        {/* HERO SECTION */}
        <section className="space-y-6">
          <div className="max-w-3xl space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#292a2d] text-brand-primary font-mono text-[11px] uppercase tracking-wider">
              Products &amp; Shipped Work
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Products <span className="text-brand-primaryCont">We Built.</span> Systems{' '}
              <span className="text-brand-periwinkle">In Production.</span>
            </h1>
            <p className="text-sm sm:text-base text-[#e2bfb0] leading-relaxed">
              From our flagship autonomous AI QA agent QraftAI to VS Code DevSecOps extensions, 3D industrial digital twins, multi-MCP agent gateways, and enterprise RAG platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5 bg-[#1f1f23] rounded-3xl p-6 sm:p-7 flex flex-col justify-between border border-white/5 space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="px-3 py-1 rounded-full bg-purple-400/15 text-purple-300">Flagship Product</span>
                  <span className="text-[#e2bfb0]">qa.swiftscalesoftware.com</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  QraftAI — Stop Writing Tests. Hire an AI Agent. Ship 10x Faster.
                </h2>
                <p className="text-sm text-[#e2bfb0] leading-relaxed">
                  Replaces Selenium, Cypress, and manual Appium maintenance with a dedicated AI agent that understands your product and tests every pull request live.
                </p>
              </div>

              <div className="space-y-2 text-xs font-mono text-[#e2bfb0]">
                <div className="px-3 py-2 rounded-xl bg-[#16171b] flex justify-between gap-2">
                  <span className="text-white">Web</span>
                  <span className="text-brand-periwinkle text-right">Chrome · Safari · Firefox · Edge</span>
                </div>
                <div className="px-3 py-2 rounded-xl bg-[#16171b] flex justify-between gap-2">
                  <span className="text-white">Mobile</span>
                  <span className="text-brand-primary text-right">Real iOS &amp; Android (No Code)</span>
                </div>
                <div className="px-3 py-2 rounded-xl bg-[#16171b] flex justify-between gap-2">
                  <span className="text-white">Sync</span>
                  <span className="text-purple-300 text-right">Jira · GitHub · Slack · Linear</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-white/10">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={COMPANY.qraftUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full bg-[#ff6b00] hover:bg-[#e05b00] text-white text-xs font-bold shadow-md inline-flex items-center gap-1.5"
                  >
                    <span>Try QraftAI Live</span>
                    <span className="material-symbols-outlined text-[15px]">arrow_outward</span>
                  </a>
                  <a href="#qraftai" className="text-brand-periwinkle text-xs font-bold hover:underline">
                    How It Works ↓
                  </a>
                </div>
                <a href={COMPANY.calendly} target="_blank" rel="noreferrer" className="font-mono text-[11px] text-brand-primary hover:underline">
                  Book Demo →
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <QraftVideoShowcase />
            </div>
          </div>
        </section>

        {/* QRAFTAI 6 STEPS & INTERACTIVE PRICING */}
        <section id="qraftai" className="space-y-8 scroll-mt-24">
          <div>
            <span className="font-mono text-xs text-brand-periwinkle uppercase tracking-wider">How QraftAI Works</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Six Steps From Setup to Continuous Testing</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {QRAFT_STEPS.map((s, idx) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.04, duration: 0.35 }}
                className="bg-[#1f1f23] rounded-2xl p-6 flex flex-col justify-between border border-white/5 space-y-4 hover:border-white/15 transition-colors"
              >
                <div>
                  <span className="font-mono text-2xl text-brand-primary font-black block mb-2">{s.step}</span>
                  <h3 className="text-lg font-bold text-white mb-1.5">{s.title}</h3>
                  <p className="text-xs sm:text-sm text-[#e2bfb0] leading-relaxed">{s.desc}</p>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-brand-periwinkle pt-2 border-t border-white/5">
                  <span className="material-symbols-outlined text-[15px]">{s.icon}</span>
                  <span>{s.tag}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <QraftPricingSection theme="dark" />
        </section>

        {/* SHIPPED PRODUCTS & CLIENT BUILDS */}
        <section id="portfolio" className="space-y-6 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="font-mono text-xs text-brand-primary uppercase tracking-wider">Production Work</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">All Products &amp; Client Releases</h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                      active ? 'text-white' : 'bg-[#1f1f23] hover:bg-[#292a2d] text-[#e2bfb0]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="products-category-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#0057fb]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((proj) => {
                const hasCta = Boolean(proj.ctaHref);
                const openBrief = () => !hasCta && setSelectedProject(proj);

                return (
                  <motion.div
                    layout
                    key={proj.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                    className={proj.featured && activeCategory === 'All' ? 'md:col-span-2' : ''}
                  >
                    <SpotlightCard
                      role={!hasCta ? 'button' : undefined}
                      tabIndex={!hasCta ? 0 : undefined}
                      onClick={openBrief}
                      onKeyDown={
                        !hasCta
                          ? (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), openBrief())
                          : undefined
                      }
                      glowColor={proj.featured ? 'rgba(255, 94, 30, 0.2)' : 'rgba(139, 92, 246, 0.16)'}
                      className={`h-full bg-[#1f1f23] rounded-3xl p-6 sm:p-7 flex flex-col justify-between border space-y-5 group transition-transform ${
                        proj.featured ? 'border-[#ff6b00]/35' : 'border-white/5 hover:-translate-y-0.5 hover:border-white/15'
                      } ${!hasCta ? 'cursor-pointer' : ''}`}
                    >
                      <div className="relative z-10 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-3 py-0.5 rounded-full bg-[#ff6b00]/20 text-brand-primary font-mono text-[10px] uppercase font-bold">
                            {proj.eyebrow}
                          </span>
                          <span className="font-mono text-[11px] text-[#e2bfb0]">{proj.badge}</span>
                        </div>
                        <h3 className="text-xl font-bold text-white group-hover:text-brand-peach transition-colors">
                          {proj.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#e2bfb0] leading-relaxed">{proj.summary}</p>
                      </div>

                      <div className="relative z-10 space-y-3 pt-2">
                        <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                          {proj.stack.map((t) => (
                            <span key={t} className="px-2.5 py-1 rounded bg-[#292a2d] text-white/85">{t}</span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-white/5">
                          <span className="font-mono text-xs text-brand-periwinkle font-bold">
                            {proj.metrics[0]?.value}
                          </span>
                          {hasCta ? (
                            <a
                              href={proj.ctaHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-brand-primary font-bold text-xs hover:underline"
                            >
                              <span>{proj.ctaLabel}</span>
                              <span className="material-symbols-outlined text-[15px]">arrow_outward</span>
                            </a>
                          ) : (
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-brand-amber group-hover:translate-x-0.5 transition-transform">
                              <span>Architecture</span>
                              <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#1f1f23] rounded-3xl p-7 sm:p-10 border border-white/5 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-xs text-brand-primary uppercase">Direct Access</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Need an AI Agent, Test Suite, or Custom Product Built?
            </h2>
            <p className="text-sm text-[#e2bfb0]">
              Schedule a 30-minute walkthrough directly with Soubhik and Omkar—zero sales middlemen.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <a
              href={COMPANY.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-[#ff6b00] hover:bg-[#e05b00] text-white text-xs font-bold"
            >
              Book 30-Min Call →
            </a>
            <a
              href={COMPANY.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-full bg-[#292a2d] hover:bg-[#343538] text-white text-xs font-bold"
            >
              WhatsApp Direct
            </a>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppWidget />
      <ProjectBriefDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
