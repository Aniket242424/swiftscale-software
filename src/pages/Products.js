import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar, { TopBar } from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppWidget from '../components/WhatsAppWidget';
import { CASE_STUDIES, COMPANY, QRAFT_PRICING } from '../data/swiftscaleData';

const QRAFT_STEPS = [
  {
    step: '01',
    title: 'Hire Your Dedicated Agent',
    desc: "Provision a sandboxed autonomous instance initialized with your application's domain knowledge, role hierarchies, and auth protocols.",
    tag: 'Zero Configuration Setup',
    icon: 'smart_toy',
    accent: 'text-brand-periwinkle',
    hoverText: 'group-hover:text-brand-primary',
  },
  {
    step: '02',
    title: 'Autonomous App Discovery',
    desc: 'Crawls production or staging URLs without scripts. Maps complex multi-step state machines, dynamic inputs, forms, and DOM node hierarchies automatically.',
    tag: 'DOM Graph Synthesis',
    icon: 'hub',
    accent: 'text-purple-300',
    hoverText: 'group-hover:text-brand-periwinkle',
    offset: true,
  },
  {
    step: '03',
    title: 'Connect Jira, Linear & Git',
    desc: 'Auto-ingests acceptance criteria straight from issue trackers. Generates test requirements immediately when developers open Pull Requests.',
    tag: 'Bi-directional Sync',
    icon: 'sync_alt',
    accent: 'text-brand-primary',
    hoverText: 'group-hover:text-brand-primaryCont',
  },
  {
    step: '04',
    title: 'Generates Edge-Case Tests',
    desc: 'Uses multi-LLM reasoning to synthesize hostile corner-cases, race conditions, empty data states, and boundary validation rules.',
    tag: 'Deterministic Assertion Engine',
    icon: 'psychology',
    accent: 'text-brand-periwinkle',
    hoverText: 'group-hover:text-purple-300',
  },
  {
    step: '05',
    title: 'Executes Live on Web & Mobile',
    desc: 'Spins up Chromium, Firefox, WebKit, iOS Simulator, and real Android device pods. Validates responsiveness, accessibility, and visual layouts.',
    tag: 'Real Browser Grid Fleet',
    icon: 'devices',
    accent: 'text-brand-primaryCont',
    hoverText: 'group-hover:text-brand-primary',
    offset: true,
  },
  {
    step: '06',
    title: 'Self-Heals & Reports 24/7',
    desc: 'UI changed? The agent dynamically re-routes selectors without breaking builds. Delivers interactive video traces and automated GitHub PR fix suggestions.',
    tag: 'Zero-Maintenance Guarantee',
    icon: 'healing',
    accent: 'text-brand-periwinkle',
    hoverText: 'group-hover:text-brand-periwinkle',
  },
];

const CATEGORIES = [
  'All Projects',
  'US & UK SaaS',
  'FinTech & Trading',
  'AI & RAG Workflows',
  'Mobile iOS/Android',
  'Cloud & DevOps',
];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('All Projects');

  const visibleCases =
    activeCategory === 'All Projects'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#121316] text-[#e3e2e6]">
      <TopBar theme="dark" />
      <Navbar theme="dark" />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-24 space-y-24 relative">
        {/* Typographic Watermark */}
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 select-none overflow-hidden opacity-[0.03] w-full text-center">
          <span className="text-[120px] md:text-[210px] font-black tracking-tighter uppercase text-brand-periwinkle">
            PORTFOLIO
          </span>
        </div>

        {/* HERO SECTION: 7:5 ASYMMETRIC BENTO */}
        <section className="relative z-10 space-y-8">
          <div className="max-w-4xl space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#292a2d] text-brand-primary font-mono text-[11px] uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primaryCont opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary" />
              </span>
              <span>In-House AI Lab &amp; Production Engineering Portfolio</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.08]">
              Intelligent Products <span className="text-brand-primaryCont">We Own.</span>
              <br />
              Enterprise Systems <span className="text-brand-periwinkle">We Scale.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#e2bfb0] max-w-3xl leading-relaxed">
              Alongside high-conviction client engineering across the US, UK, and global markets, SwiftScale builds and operates proprietary autonomous AI systems in production. Explore our flagship tools, algorithmic engines, open-source work, and client case studies.
            </p>
          </div>

          {/* Quick Section Anchors */}
          <div className="flex items-center gap-2 flex-wrap">
            <a
              href="#flagship-qraftai"
              className="px-4 py-2 rounded-full bg-[#0057fb] text-white text-xs font-bold shadow-sm hover:opacity-95 transition-all"
            >
              QraftAI (Flagship)
            </a>
            <a
              href="#algorithmic-trading"
              className="px-4 py-2 rounded-full bg-[#292a2d] hover:bg-[#343538] text-white text-xs font-bold transition-all"
            >
              Trading Engine
            </a>
            <a
              href="#pixellens-oss"
              className="px-4 py-2 rounded-full bg-[#292a2d] hover:bg-[#343538] text-white text-xs font-bold transition-all"
            >
              PixelLens OSS
            </a>
            <a
              href="#case-studies"
              className="px-4 py-2 rounded-full bg-[#292a2d] hover:bg-[#343538] text-white text-xs font-bold transition-all"
            >
              Client Case Studies
            </a>
            <a
              href={COMPANY.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-[#ff6b00]/20 text-brand-primary text-xs font-bold flex items-center gap-1.5 hover:bg-[#ff6b00]/30 transition-all"
            >
              <span className="material-symbols-outlined text-[15px]">play_circle</span>
              <span>Book Interactive Demo</span>
            </a>
          </div>

          {/* Asymmetric Hero Split (7:5) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7 bg-[#1f1f23] rounded-[32px] p-8 flex flex-col justify-between relative overflow-hidden shadow-xl border border-white/5"
            >
              <div className="absolute -right-16 -top-16 w-64 h-64 bg-[#ff6b00]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-purple-400/15 text-purple-300 font-mono text-[11px]">
                    Proprietary AI Flagship
                  </span>
                  <span className="text-[#e2bfb0] font-mono text-[11px]">v3.1 Production</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  Autonomous Quality Assurance that writes, discovers, and self-heals in real time.
                </h2>
                <p className="text-sm text-[#e2bfb0] leading-relaxed">
                  Engineered from our Pune headquarters for enterprise engineering leads tired of fragile Selenium and Playwright scripts. QraftAI acts like a senior SDET embedded 24/7 in your CI/CD pipeline.
                </p>
              </div>
              <div className="pt-8 flex flex-wrap items-center gap-4 relative z-10">
                <a
                  href={COMPANY.qraftUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-[#ff6b00] hover:bg-[#e05b00] text-white text-xs font-bold transition-all shadow-md flex items-center gap-1.5"
                >
                  <span>Launch QraftAI Console</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_outward</span>
                </a>
                <a
                  href="#flagship-qraftai"
                  className="text-brand-periwinkle text-xs font-bold hover:underline flex items-center gap-1"
                >
                  <span>Explore Architecture &amp; Workflow</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_downward</span>
                </a>
              </div>
            </motion.div>

            {/* Right Telemetry Terminal Card (5 cols) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="lg:col-span-5 bg-[#0d0e11] rounded-[32px] p-6 shadow-xl flex flex-col justify-between font-mono border border-white/10"
            >
              <div className="flex items-center justify-between pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-[#ff6b00]" />
                  <span className="w-3 h-3 rounded-full bg-[#0057fb]" />
                  <span className="text-[11px] text-[#e2bfb0] ml-2">live-fleet-orchestrator.agent</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-[#ff6b00]/20 text-brand-primary text-[10px] uppercase font-bold tracking-widest animate-pulse">
                  LIVE MONITOR
                </span>
              </div>

              <div className="space-y-2.5 text-xs text-[#e2bfb0]">
                <div className="p-2.5 rounded-xl bg-[#1b1b1f] flex items-center justify-between">
                  <span className="text-white">Target Service:</span>
                  <span className="text-brand-periwinkle">qa.swiftscalesoftware.com</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#1b1b1f] space-y-1.5">
                  <div className="flex justify-between text-white">
                    <span>Parallel Workers Active:</span>
                    <span className="text-brand-primary font-bold">Cross-Browser Fleet</span>
                  </div>
                  <div className="w-full bg-[#343538] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#ff6b00] h-full w-[88%] rounded-full" />
                  </div>
                  <div className="flex justify-between text-[10px] text-[#e2bfb0] pt-0.5">
                    <span>Chrome · Safari · Firefox · Edge · Mobile</span>
                    <span className="text-brand-primary">Parallel PR Gate</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl bg-[#1b1b1f]">
                    <p className="text-[10px] text-[#e2bfb0]">FLAKY TEST RATE</p>
                    <p className="text-lg font-bold text-white">0.00%</p>
                    <p className="text-[10px] text-brand-periwinkle">Self-Healing AI Guard</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#1b1b1f]">
                    <p className="text-[10px] text-[#e2bfb0]">PR PIPELINE</p>
                    <p className="text-lg font-bold text-white">
                      2.1m <span className="text-[10px] text-brand-primary">PASSED</span>
                    </p>
                    <p className="text-[10px] text-[#e2bfb0]">Auto-healed selectors</p>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-[#292a2d] text-[11px] text-white flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-brand-periwinkle text-[16px]">verified</span>
                    <span>DOM Graph Self-Healing</span>
                  </span>
                  <span className="text-brand-periwinkle font-bold">STATE: NOMINAL</span>
                </div>
              </div>

              <div className="pt-3 text-[11px] text-[#e2bfb0] flex items-center justify-between">
                <span>Cluster: Pune Core (IN-PN-01)</span>
                <span className="text-brand-primary">Active PR Sync</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FLAGSHIP SECTION: QRAFTAI DEEP DIVE */}
        <section id="flagship-qraftai" className="space-y-10 scroll-mt-24">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#0057fb]/20 text-brand-periwinkle font-mono text-[11px] uppercase tracking-wider">
              <span>Flagship Autonomous AI Product · qa.swiftscalesoftware.com</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              QraftAI — Stop Writing Tests. Hire an AI Agent. Ship 10x Faster.
            </h2>
            <p className="text-sm sm:text-base text-[#e2bfb0] leading-relaxed">
              Built end-to-end by SwiftScale Software, QraftAI is an autonomous AI QA agent—not a brittle record-and-playback tool. Assign a dedicated agent to your web or mobile app: it explores user journeys, ingests Jira tickets, writes deterministic test suites, and executes live across real browsers and mobile devices.
            </p>
          </div>

          {/* 6-Step Staggered Workflow */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {QRAFT_STEPS.map((s) => (
              <div
                key={s.step}
                className={`bg-[#1f1f23] rounded-[28px] p-6 flex flex-col justify-between hover:bg-[#292a2d] transition-colors shadow-md border border-white/5 group ${
                  s.offset ? 'lg:-mt-3' : ''
                }`}
              >
                <div>
                  <span className={`font-mono text-3xl text-[#5a4136] font-black mb-4 block transition-colors ${s.hoverText}`}>
                    {s.step}
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
                  <p className="text-xs sm:text-sm text-[#e2bfb0] leading-relaxed">{s.desc}</p>
                </div>
                <div className={`mt-5 pt-3 flex items-center gap-2 text-[11px] font-mono ${s.accent}`}>
                  <span className="material-symbols-outlined text-[16px]">{s.icon}</span>
                  <span>{s.tag}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Benchmark Comparison Matrix */}
          <div className="w-full bg-[#0d0e11] rounded-[28px] p-6 sm:p-8 shadow-xl overflow-x-auto space-y-5 border border-white/5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] text-brand-primary uppercase tracking-wider">Benchmark Matrix</span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">Architectural Comparison</h3>
              </div>
              <span className="text-[#e2bfb0] text-xs font-mono hidden md:inline">Engineering Workflow Comparison</span>
            </div>

            <table className="w-full text-left font-mono text-xs sm:text-sm min-w-[600px]">
              <thead>
                <tr className="bg-[#292a2d] text-[#e2bfb0]">
                  <th className="py-3 px-4 rounded-l-xl">Vector / Capability</th>
                  <th className="py-3 px-4">Manual QA Testing</th>
                  <th className="py-3 px-4">Cypress / Playwright</th>
                  <th className="py-3 px-4 rounded-r-xl bg-[#0057fb]/20 text-brand-periwinkle">QraftAI Autonomous Agent</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#343538]">
                {[
                  ['Suite Authoring Speed', 'Weeks per release', 'Days of manual scripting', 'Minutes (Automated Synthesis)', 'text-brand-primary font-bold'],
                  ['Flaky Test Maintenance', 'Fatigued human hours', 'High (20-35% dev time)', 'Self-Healing DOM Reasoning', 'text-brand-periwinkle font-bold'],
                  ['CI/CD PR Turnaround', 'Bottleneck (24-48h delay)', '15-30 minutes', 'Minutes in Parallel on every PR', 'text-white font-bold'],
                  ['Mobile + Web Parity', 'Manual device checks', 'Separate Appium stack needed', 'Unified Agent Driver (Both)', 'text-purple-300 font-bold'],
                  ['Root Cause Analysis', 'Subjective notes', 'Raw stack traces', 'AI Replay + Network Trace', 'text-brand-periwinkle font-bold'],
                ].map(([cap, manual, fw, qraft, qColor]) => (
                  <tr key={cap}>
                    <td className="py-3.5 px-4 text-white font-bold">{cap}</td>
                    <td className="py-3.5 px-4 text-[#e2bfb0]">{manual}</td>
                    <td className="py-3.5 px-4 text-[#e2bfb0]">{fw}</td>
                    <td className={`py-3.5 px-4 bg-[#1f1f23]/60 ${qColor}`}>{qraft}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pricing Grid on Dark Surface */}
          <div className="space-y-5 pt-2">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="font-mono text-[11px] text-brand-primary uppercase tracking-wider">Predictable Pricing</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">Deploy QraftAI For Your Team</h3>
              </div>
              <p className="font-mono text-xs text-[#e2bfb0]">No credit card required · Cancel anytime</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {QRAFT_PRICING.map((tier) => (
                <div
                  key={tier.name}
                  className={`rounded-[28px] p-6 flex flex-col justify-between space-y-6 relative overflow-hidden border ${
                    tier.popular
                      ? 'bg-gradient-to-b from-[#292a2d] via-[#1f1f23] to-[#0d0e11] border-brand-primaryCont/50 shadow-2xl lg:-mt-2'
                      : 'bg-[#1f1f23] border-white/5 hover:bg-[#292a2d] transition-colors'
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute top-0 right-0 px-3 py-1 bg-[#ff6b00] text-white font-mono text-[10px] font-bold uppercase rounded-bl-xl tracking-wider">
                      Most Popular
                    </div>
                  )}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={`font-mono text-xs uppercase ${tier.popular ? 'text-brand-primary' : 'text-[#e2bfb0]'}`}>
                        {tier.name}
                      </span>
                      <span className="font-mono text-[10px] text-[#e2bfb0]/70">{tier.steps}</span>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className={`text-4xl font-extrabold ${tier.popular ? 'text-brand-primary' : 'text-white'}`}>
                        {tier.price}
                      </span>
                      {tier.unit && <span className="text-[#e2bfb0] font-mono text-xs">{tier.unit}</span>}
                    </div>
                    <p className="text-xs text-[#e2bfb0]">{tier.subtitle}</p>
                    <ul className="space-y-2 pt-2 font-mono text-xs text-[#e3e2e6]">
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-[16px] text-brand-primary">check_circle</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={tier.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-2.5 text-center rounded-full text-xs font-bold transition-colors ${
                      tier.popular
                        ? 'bg-[#ff6b00] hover:bg-[#e05b00] text-white'
                        : 'bg-[#343538] hover:bg-[#0057fb] text-white'
                    }`}
                  >
                    {tier.cta}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ALGORITHMIC TRADING ENGINE */}
        <section id="algorithmic-trading" className="space-y-6 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#292a2d] text-brand-primary font-mono text-[11px] uppercase tracking-wider">
                <span>FinTech In-House Product · Live Execution</span>
              </div>
              <h2 className="text-3xl font-extrabold text-white">
                Multi-Worker Algorithmic Trading System
              </h2>
            </div>
            <a
              href={COMPANY.tradingDashboard}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-[#ff6b00] hover:bg-[#e05b00] text-white font-mono text-xs font-bold inline-flex items-center gap-1.5 w-fit transition-colors"
            >
              <span>View Live Dashboard</span>
              <span className="material-symbols-outlined text-[15px]">arrow_outward</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Telemetry Console */}
            <div className="lg:col-span-7 bg-[#0d0e11] rounded-[28px] p-6 sm:p-8 flex flex-col justify-between shadow-xl space-y-5 font-mono border border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-primary animate-ping" />
                  <span className="text-xs text-white font-bold">ENGINE_CORE_CLUSTER // RUNNING</span>
                </div>
                <span className="text-[11px] text-[#e2bfb0]">SESSION: IST-LIVE</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                {[
                  ['MARKET REGIME', 'Trending', 'Regime Detection', 'text-brand-primary'],
                  ['CAPITAL SAFETY', '3-Lock', 'Safety Gate', 'text-brand-periwinkle'],
                  ['BROKER LINK', 'Upstox', 'Live Execution', 'text-white'],
                  ['CIRCUIT STATUS', 'ARMED', 'Auto Risk Guard', 'text-white'],
                ].map(([label, val, sub, color]) => (
                  <div key={label} className="p-3 bg-[#1f1f23] rounded-xl">
                    <p className="text-[10px] text-[#e2bfb0]">{label}</p>
                    <p className={`text-base font-bold ${color}`}>{val}</p>
                    <p className="text-[9px] text-[#e2bfb0]/70">{sub}</p>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-[#1b1b1f] rounded-2xl space-y-2">
                <div className="flex items-center justify-between text-[11px] text-[#e2bfb0]">
                  <span>Real-Time Market Data Pipeline</span>
                  <span className="text-brand-primary font-bold">Redis Pub/Sub Active</span>
                </div>
                <div className="w-full h-16">
                  <svg className="w-full h-full text-brand-primary" preserveAspectRatio="none" viewBox="0 0 300 60">
                    <path
                      d="M0,50 L25,48 L50,42 L75,45 L100,30 L125,35 L150,20 L175,28 L200,12 L225,18 L250,8 L275,14 L300,5"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M0,50 L25,48 L50,42 L75,45 L100,30 L125,35 L150,20 L175,28 L200,12 L225,18 L250,8 L275,14 L300,5 L300,60 L0,60 Z"
                      fill="currentColor"
                      fillOpacity="0.1"
                    />
                  </svg>
                </div>
              </div>

              <div className="bg-[#1b1b1f] p-3.5 rounded-xl text-[11px] space-y-1 text-[#e2bfb0]">
                <p><span className="text-brand-periwinkle">[WORKER_01]</span> Ingested market ticks via Upstox WebSocket stream.</p>
                <p><span className="text-brand-primary">[REGIME_GATE]</span> Verified regime classifier confidence &amp; strategy lock.</p>
                <p><span className="text-white">[SAFETY_LOCK]</span> All 3 capital safety gates passed prior to live routing.</p>
              </div>
            </div>

            {/* Architecture Pillars */}
            <div className="lg:col-span-5 bg-[#1f1f23] rounded-[28px] p-6 sm:p-8 flex flex-col justify-between shadow-lg space-y-6 border border-white/5">
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white">Institutional-Grade Safety &amp; Concurrency</h3>
                <p className="text-sm text-[#e2bfb0] leading-relaxed">
                  Built for volatile live markets. Independent daemon workers isolate strategy execution while strict safety interlocks guard capital exposure.
                </p>
                <div className="space-y-3 pt-1">
                  {[
                    ['shield', 'text-brand-primary', '3-Lock Capital Safety Gate', 'Multi-stage capital interlocks before going live with real orders.'],
                    ['speed', 'text-brand-periwinkle', 'Multi-Worker Concurrency', 'Isolated async workers backed by Redis & Postgres queues.'],
                    ['troubleshoot', 'text-purple-300', 'Real-Time Regime Detection', 'Continuously classifies market conditions before triggering strategies.'],
                  ].map(([icon, color, title, desc]) => (
                    <div key={title} className="flex items-start gap-3">
                      <span className={`material-symbols-outlined ${color} text-[20px] mt-0.5`}>{icon}</span>
                      <div>
                        <h4 className="text-sm font-bold text-white">{title}</h4>
                        <p className="text-xs text-[#e2bfb0]">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-mono text-[11px] text-[#e2bfb0] mb-2">CORE RUNTIME STACK</p>
                <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                  {['Python', 'PostgreSQL', 'Redis Cluster', 'Upstox API', 'AWS'].map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded bg-[#292a2d] text-white">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PIXELLENS HERITAGE */}
        <section id="pixellens-oss" className="scroll-mt-24">
          <div className="bg-[#1b1b1f] rounded-[28px] p-6 sm:p-10 shadow-lg border border-white/5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#292a2d] text-purple-300 font-mono text-[11px] uppercase tracking-wider">
                <span className="material-symbols-outlined text-[15px]">code_blocks</span>
                <span>Open-Source Engineering Heritage · Shipped 2020</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                PixelLens QA Framework — Visual Regression Before the AI Wave
              </h2>
              <p className="text-sm text-[#e2bfb0] leading-relaxed">
                Shipped in 2020—years before generative LLMs flooded the market—PixelLens was engineered as a C# / SpecFlow BDD visual screenshot comparison engine with batch processing and actionable visual diffs across browser viewports.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs text-white">
                {['C# & .NET', 'SpecFlow BDD', 'Selenium WebDriver', 'Batch Visual Diffing'].map((item) => (
                  <div key={item} className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-purple-300">check</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#1f1f23] p-6 rounded-2xl flex flex-col justify-between space-y-4 border border-white/5">
              <div>
                <span className="font-mono text-[10px] text-[#e2bfb0] uppercase">Public Artifact</span>
                <h4 className="text-lg font-bold text-white mt-1">Foundation of QraftAI</h4>
                <p className="text-xs text-[#e2bfb0] mt-2 leading-relaxed">
                  The deterministic visual comparison heuristics created in PixelLens laid the engineering foundation for QraftAI&apos;s autonomous computer-vision loops.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={COMPANY.githubPixelLens}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-[#343538] hover:bg-[#38393c] text-white text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <span>GitHub</span>
                  <span className="material-symbols-outlined text-[15px]">arrow_outward</span>
                </a>
                <a
                  href={COMPANY.pixelLensDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-purple-400/20 hover:bg-purple-400/30 text-purple-200 text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <span>Watch Demo</span>
                  <span className="material-symbols-outlined text-[15px]">play_arrow</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE CLIENT PORTFOLIO & CASE STUDIES */}
        <section id="case-studies" className="space-y-8 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#292a2d] text-brand-periwinkle font-mono text-[11px] uppercase tracking-wider">
                <span>Client Production Systems · Shipped &amp; Maintained</span>
              </div>
              <h2 className="text-3xl font-extrabold text-white tracking-tight">
                Enterprise Deployments Across US, UK &amp; Global Markets
              </h2>
            </div>
            <p className="font-mono text-xs text-[#e2bfb0]">Zero junior handoffs · Direct founder execution</p>
          </div>

          {/* Working Category Filters */}
          <div className="flex items-center gap-2 flex-wrap">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    active
                      ? 'bg-[#0057fb] text-white shadow-sm'
                      : 'bg-[#1f1f23] hover:bg-[#292a2d] text-[#e2bfb0] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Filtered Case Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {visibleCases.map((cs) => (
              <motion.div
                layout
                key={cs.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className={`${
                  cs.featured && activeCategory === 'All Projects' ? 'md:col-span-12 lg:col-span-8' : 'md:col-span-6 lg:col-span-4'
                } bg-[#1f1f23] rounded-[28px] p-6 sm:p-8 flex flex-col justify-between shadow-xl border border-white/5 group`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-0.5 rounded-full bg-[#ff6b00]/20 text-brand-primary font-mono text-[10px] uppercase font-bold">
                      {cs.eyebrow}
                    </span>
                    <span className="font-mono text-[11px] text-[#e2bfb0]">{cs.badge}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-brand-primary transition-colors">
                    {cs.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#e2bfb0] leading-relaxed">{cs.summary}</p>
                </div>

                <div className="pt-5 space-y-3">
                  {cs.metrics?.length > 1 ? (
                    <div className="grid grid-cols-3 gap-2 font-mono">
                      {cs.metrics.map((m) => (
                        <div key={m.label} className="p-2.5 bg-[#292a2d] rounded-xl">
                          <p className="text-[9px] text-[#e2bfb0]">{m.label}</p>
                          <p className={`text-sm font-bold ${m.accent}`}>{m.value}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    cs.metrics?.[0] && (
                      <div className="p-2.5 bg-[#292a2d] rounded-xl font-mono text-[11px] flex justify-between">
                        <span className="text-[#e2bfb0]">{cs.metrics[0].label}:</span>
                        <span className={`font-bold ${cs.metrics[0].accent}`}>{cs.metrics[0].value}</span>
                      </div>
                    )
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap gap-1.5 font-mono text-[11px] text-[#e2bfb0]">
                      {cs.stack.map((tech) => (
                        <span key={tech} className="px-2 py-0.5 rounded bg-[#292a2d]">{tech}</span>
                      ))}
                    </div>
                    {cs.ctaHref && (
                      <a
                        href={cs.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-primary font-bold text-xs hover:underline inline-flex items-center gap-1"
                      >
                        <span>{cs.ctaLabel}</span>
                        <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* FOUNDER ARCHITECTURAL AUDIT CTA */}
        <section>
          <div className="bg-[#1f1f23] rounded-[32px] p-8 md:p-12 shadow-2xl relative overflow-hidden border border-white/5">
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#ff6b00]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#ff6b00]/20 text-brand-primary font-mono text-[11px] uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-brand-primary animate-ping" />
                  <span>Direct Founder Access · Zero Sales Gatekeepers</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Have a Custom Product or AI System to Architect?
                </h2>
                <p className="text-sm sm:text-base text-[#e2bfb0] leading-relaxed">
                  Whether you need a dedicated QraftAI rollout, an architectural sprint audit, or a full turnkey product build, speak directly with Soubhik and Omkar without layers of account executives.
                </p>
                <div className="flex flex-wrap items-center gap-5 pt-1 font-mono text-xs text-[#e2bfb0]">
                  <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] text-brand-periwinkle">verified_user</span> Mutual NDA First</span>
                  <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] text-brand-periwinkle">forum</span> Direct Slack / GitHub Invite</span>
                  <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] text-brand-periwinkle">schedule</span> Pune (IST) · US (EST/PST) · UK (BST)</span>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <a
                  href={COMPANY.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-full bg-[#ff6b00] hover:bg-[#e05b00] text-white text-xs font-bold shadow-md text-center flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Schedule 30-Min Discovery Call</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </a>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-full bg-[#292a2d] hover:bg-[#343538] text-white text-xs font-bold text-center flex items-center justify-center gap-2 transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px] text-brand-periwinkle">chat</span>
                  <span>WhatsApp Founders Directly</span>
                </a>
                <div className="pt-1 text-center">
                  <a href={`mailto:${COMPANY.email}`} className="font-mono text-xs text-brand-primary hover:underline">
                    {COMPANY.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
