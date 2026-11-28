import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Navbar, { TopBar } from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppWidget from '../components/WhatsAppWidget';
import { StarburstGlyph } from '../components/ArtisticVisuals';
import { COMPANY } from '../data/swiftscaleData';

function formatZoneTime(timeZone) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(new Date());
}

const PODS = [
  {
    code: 'POD 01',
    title: 'AI Agents & LLMs',
    desc: 'RAG pipelines, deterministic eval gates, autonomous test generation workflows & agentic reasoning graphs.',
    accent: 'text-orange-400',
  },
  {
    code: 'POD 02',
    title: 'Full-Stack SaaS',
    desc: 'High-concurrency APIs, multi-tenant PostgreSQL architectures, real-time dashboards & modern responsive frontends.',
    accent: 'text-[#b6c4ff]',
  },
  {
    code: 'POD 03',
    title: 'Cloud & DevOps',
    desc: 'Kubernetes clusters, Terraform IaC, zero-trust cloud network policies, and proactive FinOps cost audits.',
    accent: 'text-[#cfbef4]',
  },
  {
    code: 'POD 04',
    title: 'SDET & QA Core',
    desc: 'Self-healing QraftAI deployments, Playwright & Selenium Grid suites, API contracts & zero flaky tests.',
    accent: 'text-amber-300',
  },
];

export default function AboutPage() {
  const [clocks, setClocks] = useState({
    ist: formatZoneTime('Asia/Kolkata'),
    lon: formatZoneTime('Europe/London'),
    sf: formatZoneTime('America/Los_Angeles'),
  });
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setClocks({
        ist: formatZoneTime('Asia/Kolkata'),
        lon: formatZoneTime('Europe/London'),
        sf: formatZoneTime('America/Los_Angeles'),
      });
    }, 10000);
    return () => clearInterval(id);
  }, []);

  const handleCopy = () => {
    navigator.clipboard?.writeText(COMPANY.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1a1c1a]">
      <TopBar />
      <Navbar />

      <div className="relative w-full overflow-hidden px-4 sm:px-6 lg:px-8 pt-10 pb-24">
        {/* Background Typographic Watermark */}
        <div className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 select-none opacity-[0.03] text-[150px] lg:text-[250px] font-black tracking-tighter whitespace-nowrap leading-none text-[#0045cc] z-0">
          FOUNDERS
        </div>

        {/* 1. HERO SECTION (7:5 Split Bento) */}
        <section className="relative z-10 max-w-7xl mx-auto mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Column (7 Cols) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 flex flex-col justify-between bg-[#F4F3F0] p-8 lg:p-14 rounded-3xl shadow-sm border border-[#e3e2e0]"
            >
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#e3e2e0] mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff5722] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff5722]" />
                  </span>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1a1c1a]">
                    About SwiftScale Software · Pune HQ &amp; Global Footprint
                  </span>
                </div>

                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold text-[#1a1c1a] leading-[1.08] tracking-tight mb-5">
                  Engineers, Architects &amp; AI Practitioners.
                  <br />
                  <span className="text-[#ff5722] underline decoration-[#0d5bff] decoration-wavy decoration-2 underline-offset-4">
                    Not Outsourcing Brokers.
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-[#434656] max-w-2xl leading-relaxed mb-8">
                  Founded in Pune, India, we bridge deep enterprise engineering with autonomous agentic intelligence. We build high-conviction software for ourselves and for discerning technical founders across the US, UK, and worldwide.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={COMPANY.calendly}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#ff5722] text-white text-sm font-bold hover:opacity-95 shadow-md transition-all group"
                  >
                    <span>Speak Directly With Founders</span>
                    <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </a>
                  <a
                    href="#founders"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#1a1c1a] text-sm font-bold border border-[#e3e2e0] hover:bg-[#efeeeb] transition-all"
                  >
                    <span>Meet Leadership</span>
                    <span className="material-symbols-outlined text-[18px]">south</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-xs font-mono font-bold text-[#0045cc] border border-[#dce1ff]">
                    <span className="material-symbols-outlined text-[14px]">verified</span>
                    Zero Junior Handoffs
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-xs font-mono font-bold text-[#3f465c] border border-[#e3e2e0]">
                    <span className="material-symbols-outlined text-[14px]">schedule</span>
                    US &amp; UK Overlap Ready
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-xs font-mono font-bold text-[#ff5722] border border-[#ffdbd1]">
                    <span className="material-symbols-outlined text-[14px]">token</span>
                    Makers of QraftAI
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right Column (5 Cols: Operational Pulse Dark Bento with Live Clocks) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="lg:col-span-5 relative bg-[#121316] text-white p-8 rounded-3xl shadow-xl overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute -right-8 -top-8 w-36 h-36 opacity-85 pointer-events-none select-none">
                <StarburstGlyph className="w-full h-full text-[#ff6b00]" />
              </div>

              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#ffb693] font-bold">
                    Operational Pulse
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#ff6b00]/20 text-[#ffdbcc] text-[11px] font-mono font-bold">
                    Active · Live Time
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="bg-[#1f1f23] p-4 rounded-2xl border border-white/5">
                    <div className="text-3xl font-extrabold text-[#ff6b00]">100%</div>
                    <div className="text-xs font-bold text-white mt-0.5">Senior Pods</div>
                    <div className="text-[11px] text-white/55 mt-1">SDET &amp; AI Architects</div>
                  </div>
                  <div className="bg-[#1f1f23] p-4 rounded-2xl border border-white/5">
                    <div className="text-3xl font-extrabold text-[#b6c4ff]">0%</div>
                    <div className="text-xs font-bold text-white mt-0.5">Middlemen</div>
                    <div className="text-[11px] text-white/55 mt-1">Zero commission account reps</div>
                  </div>
                </div>
              </div>

              {/* Live Clocks */}
              <div className="relative z-10 mt-6 pt-5 border-t border-white/10">
                <div className="font-mono text-[11px] uppercase tracking-wider text-white/55 mb-3 flex items-center justify-between">
                  <span>Synchronized Command Centers</span>
                  <span className="w-2 h-2 rounded-full bg-[#0057fb]" />
                </div>
                <div className="space-y-2">
                  {[
                    ['public', 'text-[#cfbef4]', 'Pune (HQ)', 'IST', clocks.ist, 'text-[#ffb693]'],
                    ['domain', 'text-[#b6c4ff]', 'London', 'BST/GMT', clocks.lon, 'text-[#b6c4ff]'],
                    ['apartment', 'text-amber-300', 'San Francisco', 'PST', clocks.sf, 'text-[#cfbef4]'],
                  ].map(([icon, iconColor, city, zone, time, timeColor]) => (
                    <div key={city} className="flex items-center justify-between px-4 py-2.5 rounded-full bg-[#292a2d]">
                      <div className="flex items-center gap-2">
                        <span className={`material-symbols-outlined text-[16px] ${iconColor}`}>{icon}</span>
                        <span className="text-xs font-bold text-white">{city}</span>
                        <span className="text-[10px] font-mono text-white/50">{zone}</span>
                      </div>
                      <span className={`text-sm font-mono font-bold ${timeColor}`}>{time}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-4 p-3 rounded-full bg-[#1b1b1f] flex items-center justify-between border border-white/5">
                <span className="font-mono text-[11px] text-white/65 pl-2">Zero-Toil Autonomous Engine</span>
                <span className="px-3 py-1 rounded-full bg-[#ff6b00] text-white font-mono text-[10px] font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[12px]">bolt</span> ACTIVE
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. THE DUAL MISSION & ORIGIN */}
        <section className="relative z-10 max-w-7xl mx-auto mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-[#F4F3F0] p-8 lg:p-12 rounded-3xl shadow-sm border border-[#e3e2e0] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[#0045cc] font-mono text-xs uppercase tracking-wider mb-3 font-bold">
                  <span className="material-symbols-outlined text-[18px]">verified_user</span>
                  <span>The Foundation Thesis</span>
                </div>
                <h2 className="text-3xl font-extrabold text-[#1a1c1a] mb-4">
                  The Dual Mission: Own the Engine &amp; Serve the Best.
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-[#434656] leading-relaxed">
                  <p>
                    SwiftScale Software was founded in {COMPANY.founded} in Pune, India, with an uncompromising conviction: traditional outsourcing is structurally broken. Built on junior bait-and-switch models and bloated hourly billing, standard agencies waste both capital and velocity.
                  </p>
                  <p>
                    We established SwiftScale on a twin foundation: First, to build and deploy{' '}
                    <strong className="text-[#1a1c1a]">QraftAI</strong>, our proprietary autonomous test generation platform. Second, to operate as an elite engineering partner for leaders in North America, the UK, and globally who demand senior builders instead of interchangeable headcounts.
                  </p>
                </div>
              </div>

              <div className="mt-8 p-4 rounded-2xl bg-white border border-[#e3e2e0] flex items-start gap-4">
                <span className="w-8 h-8 rounded-full bg-[#ff5722] text-white flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]">check</span>
                </span>
                <div>
                  <span className="text-base font-bold text-[#1a1c1a] block mb-0.5">Craftsmanship Over Churn</span>
                  <span className="text-xs text-[#434656]">
                    We strictly accept client engagements where our founders maintain direct architectural oversight and peer code reviews.
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#e3e2e0] hover:scale-[1.01] transition-transform flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs uppercase tracking-widest text-[#ff5722] font-bold">01 / Execution Standard</span>
                    <span className="material-symbols-outlined text-[#ff5722] text-[20px]">precision_manufacturing</span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#1a1c1a] mb-2">Our Mission</h3>
                  <p className="text-sm text-[#434656] leading-relaxed">
                    Eliminate manual engineering bottlenecks through agentic AI, deterministic validation, and uncompromising craftsmanship across the stack.
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-[#0045cc] font-bold">
                  <span>ZERO-TOIL EXECUTION</span>
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </div>
              </div>

              <div className="bg-[#0F121C] text-white p-8 rounded-3xl shadow-md hover:scale-[1.01] transition-transform flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs uppercase tracking-widest text-[#b6c4ff] font-bold">02 / North Star</span>
                    <span className="material-symbols-outlined text-[#b6c4ff] text-[20px]">explore</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Our Vision</h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    Make QraftAI the globally trusted standard for autonomous software quality while scaling world-class systems from Pune for the world.
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-[#ffb693] font-bold">
                  <span>GLOBAL BENCHMARK</span>
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. LEADERSHIP & FOUNDERS DEEP DIVE */}
        <section id="founders" className="relative z-10 max-w-7xl mx-auto mb-16 scroll-mt-28">
          <div className="max-w-3xl mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e3e2e0] mb-3 font-mono text-xs text-[#ff5722] font-bold uppercase tracking-wider">
              <span className="material-symbols-outlined text-[14px]">engineering</span>
              <span>Leadership &amp; Ownership</span>
            </div>
            <h2 className="text-3xl lg:text-5xl font-extrabold text-[#1a1c1a] tracking-tight mb-2">
              Engineers at the Helm.
            </h2>
            <p className="text-base sm:text-lg text-[#434656]">
              You talk, review, and architect directly with the creators. Zero account coordinators or multi-layered sales hierarchies.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
            {/* Soubhik Das (7 Cols) */}
            <div className="lg:col-span-7 bg-[#141724] text-white p-8 rounded-3xl shadow-xl flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 font-mono text-[11px] text-[#ffb693] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b00]" />
                  <span>8+ Yrs Enterprise Tech &amp; SDET Leadership · Pune, India</span>
                </div>
                <span className="material-symbols-outlined text-white/40">terminal</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start my-6">
                {/* Editorial Monogram Portrait */}
                <div className="md:col-span-4 flex flex-col items-center">
                  <div className="relative w-36 h-36 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-[#ff5e1e] via-[#7c3aed] to-[#0f52ff] flex items-center justify-center border border-white/20">
                    <span className="text-4xl font-black tracking-tight text-white">SD</span>
                    <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-black/70 text-[10px] font-mono text-[#ffdbcc] uppercase font-bold">
                      Chief Architect
                    </div>
                  </div>
                  <span className="mt-2 font-mono text-[11px] text-[#b6c4ff]">Core Engineering &amp; AI</span>
                </div>

                <div className="md:col-span-8 space-y-3">
                  <h3 className="text-2xl font-extrabold text-white">Soubhik Das</h3>
                  <p className="text-xs font-mono text-[#ff6b00] font-bold uppercase tracking-wider">
                    Co-Founder &amp; Chief Architect — Engineering &amp; AI
                  </p>
                  <p className="text-sm text-white/75 leading-relaxed">
                    8+ years architecting enterprise SDET systems, distributed cloud backends, and CI/CD pipelines. Chief architect of QraftAI and creator of PixelLens. Directs agentic reasoning workflows, deterministic test pipelines, and production engineering across all builds.
                  </p>
                  <div className="pt-1 flex flex-wrap gap-1.5 font-mono text-[11px]">
                    {['Autonomous Agents', 'Playwright / Selenium', 'Python / FastAPI', 'Node.js', 'React', 'AWS'].map((c) => (
                      <span key={c} className="px-2.5 py-1 rounded-full bg-white/10 text-white">{c}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-2 pt-4 flex flex-wrap items-center justify-between gap-3 bg-white/5 p-4 rounded-2xl">
                <a className="font-mono text-xs text-[#ffb693] hover:underline flex items-center gap-1.5" href={`mailto:${COMPANY.email}`}>
                  <span className="material-symbols-outlined text-[16px]">mail</span>
                  <span>{COMPANY.email}</span>
                </a>
                <a
                  href={COMPANY.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-[#ff6b00] text-white text-xs font-bold hover:opacity-90 transition-opacity flex items-center gap-1"
                >
                  <span>Book Architecture Call</span>
                  <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                </a>
              </div>
            </div>

            {/* Omkar (5 Cols) */}
            <div className="lg:col-span-5 bg-white p-8 rounded-3xl shadow-md border border-[#e3e2e0] flex flex-col justify-between">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F3F0] font-mono text-[11px] text-[#0045cc] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0d5bff]" />
                  <span>Product &amp; Global Scale · Pune, India</span>
                </div>
                <span className="material-symbols-outlined text-slate-400">hub</span>
              </div>

              <div className="space-y-4 my-6">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#0F52FF] to-[#FF5E1E] flex items-center justify-center text-white text-2xl font-black shrink-0 shadow-md">
                    OM
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold text-[#1a1c1a]">Omkar</h3>
                    <p className="text-xs font-mono text-[#0045cc] font-bold uppercase tracking-wider">
                      Co-Founder — Product, Strategy &amp; Ops
                    </p>
                    <div className="font-mono text-[11px] text-[#434656] mt-0.5">Cross-Border Operations Lead</div>
                  </div>
                </div>

                <p className="text-sm text-[#434656] leading-relaxed">
                  Product strategist and operations lead orchestrating international client partnerships, QraftAI positioning, roadmap scoping, and high-trust engineering delivery across US, UK, and global teams.
                </p>

                <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                  {['Product Discovery', 'Global Operations', 'SaaS Strategy', 'Partner Program'].map((d) => (
                    <span key={d} className="px-2.5 py-1 rounded-full bg-[#F4F3F0] text-[#1a1c1a]">{d}</span>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-between gap-2 bg-[#F4F3F0] p-4 rounded-2xl">
                <span className="font-mono text-xs text-[#434656] font-bold">Direct Partner Desk</span>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-[#0d5bff] text-white text-xs font-bold hover:opacity-90 transition-opacity flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[16px]">chat</span>
                  <span>WhatsApp Directly</span>
                </a>
              </div>
            </div>
          </div>

          {/* Embedded Talent Ribbon */}
          <div className="bg-[#1b1b1f] text-white p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#292a2d] flex items-center justify-center text-[#ff6b00] shrink-0">
                <span className="material-symbols-outlined text-[24px]">groups</span>
              </div>
              <div>
                <h4 className="text-base font-bold text-white">The Pune Core Engineering Pods</h4>
                <p className="text-xs text-white/65">
                  Hand-selected senior engineers embedded directly in your GitHub, Jira, and Slack channels. Zero agency middlemen.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0 font-mono text-[11px]">
              <span className="px-3 py-1.5 rounded-full bg-[#292a2d] text-[#b6c4ff]">Senior Engineers Only</span>
              <span className="px-3 py-1.5 rounded-full bg-[#292a2d] text-[#cfbef4]">Direct Founder Oversight</span>
            </div>
          </div>
        </section>

        {/* 4. PODS & TIMEZONE ALIGNMENT MATRIX */}
        <section className="relative z-10 max-w-7xl mx-auto mb-16 space-y-6">
          <div>
            <span className="font-mono text-xs text-[#0045cc] uppercase tracking-wider font-bold">04 Specialized Pods</span>
            <h2 className="text-3xl font-extrabold text-[#1a1c1a] mt-1">Talent Density &amp; Engineering Culture</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {PODS.map((pod) => (
              <div key={pod.code} className="p-6 rounded-2xl bg-[#121316] text-white shadow-md">
                <div className={`font-mono text-[11px] font-bold mb-1 ${pod.accent}`}>{pod.code}</div>
                <h3 className="text-lg font-bold mb-2">{pod.title}</h3>
                <p className="text-xs text-white/70 leading-relaxed">{pod.desc}</p>
              </div>
            ))}
          </div>

          {/* 4 Core Non-Negotiable Directives (Asymmetric Masonry Grid) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <div className="md:col-span-7 bg-[#F4F3F0] p-8 rounded-3xl border border-[#e3e2e0] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-white text-[#ff5722] font-mono text-[11px] font-bold">
                    01 [DETERMINISTIC EVALS]
                  </span>
                  <span className="material-symbols-outlined text-[#ff5722] text-[20px]">psychology</span>
                </div>
                <h3 className="text-xl font-extrabold text-[#1a1c1a] mb-2">Agentic, Not Bolted-On AI</h3>
                <p className="text-sm text-[#434656] leading-relaxed">
                  We reject gimmick wrappers. Every AI workflow we ship includes deterministic regression checks, guardrails, and measurable engineering improvements over manual baselines.
                </p>
              </div>
              <div className="mt-4 flex items-center gap-2 text-[#ff5722] font-mono text-xs font-bold">
                <span className="material-symbols-outlined text-[16px]">check_circle</span>
                <span>Audited Against Drift &amp; Flakiness</span>
              </div>
            </div>

            <div className="md:col-span-5 bg-white p-8 rounded-3xl border border-[#e3e2e0] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#F4F3F0] text-[#0045cc] font-mono text-[11px] font-bold">
                    02 [ZERO JUNIOR LEAKAGE]
                  </span>
                  <span className="material-symbols-outlined text-[#0045cc] text-[20px]">military_tech</span>
                </div>
                <h3 className="text-xl font-extrabold text-[#1a1c1a] mb-2">Built by Practitioners Only</h3>
                <p className="text-sm text-[#434656] leading-relaxed">
                  Clients never subsidize junior training wheels. You work directly with seasoned SDETs, cloud architects, and product engineers.
                </p>
              </div>
              <div className="mt-4 flex items-center gap-2 text-[#0045cc] font-mono text-xs font-bold">
                <span className="material-symbols-outlined text-[16px]">verified</span>
                <span>Senior-First Engineering</span>
              </div>
            </div>

            <div className="md:col-span-5 bg-white p-8 rounded-3xl border border-[#e3e2e0] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#F4F3F0] text-[#3f465c] font-mono text-[11px] font-bold">
                    03 [PUNE TO GLOBAL STAGE]
                  </span>
                  <span className="material-symbols-outlined text-[#3f465c] text-[20px]">public</span>
                </div>
                <h3 className="text-xl font-extrabold text-[#1a1c1a] mb-2">Global Ambition from Pune</h3>
                <p className="text-sm text-[#434656] leading-relaxed">
                  Rooted in Pune&apos;s engineering talent pool, building QraftAI and production software matching San Francisco and London velocity.
                </p>
              </div>
              <div className="mt-4 flex items-center gap-2 text-[#3f465c] font-mono text-xs font-bold">
                <span className="material-symbols-outlined text-[16px]">flight_takeoff</span>
                <span>Seamless Cross-Border Delivery</span>
              </div>
            </div>

            <div className="md:col-span-7 bg-[#121316] text-white p-8 rounded-3xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-white/10 text-[#ffb693] font-mono text-[11px] font-bold">
                    04 [100% PR VISIBILITY]
                  </span>
                  <span className="material-symbols-outlined text-[#ffb693] text-[20px]">visibility</span>
                </div>
                <h3 className="text-xl font-extrabold text-white mb-2">Radical Transparency</h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  Inspect commits in real time, monitor automated QraftAI runs on every pull request, and collaborate directly inside your Slack/GitHub workspace without sanitized monthly status fluff.
                </p>
              </div>
              <div className="mt-4 flex items-center gap-2 text-[#ffb693] font-mono text-xs font-bold">
                <span className="material-symbols-outlined text-[16px]">terminal</span>
                <span>Direct PR &amp; Walkthrough Clarity</span>
              </div>
            </div>
          </div>
        </section>

        {/* 4B. TRANSATLANTIC VELOCITY & TIMEZONE ALIGNMENT MATRIX */}
        <section className="relative z-10 max-w-7xl mx-auto mb-16">
          <div className="bg-[#F4F3F0] p-8 lg:p-12 rounded-3xl border border-[#e3e2e0]">
            <div className="max-w-3xl mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white mb-3 font-mono text-xs text-[#ff5722] font-bold uppercase tracking-wider border border-[#e3e2e0]">
                <span className="material-symbols-outlined text-[16px]">sync_alt</span>
                <span>Synchronized Execution Engine</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-[#1a1c1a] mb-2">
                Transatlantic Velocity. Real Overlap. Zero Lag.
              </h2>
              <p className="text-base text-[#434656]">
                Structured specifically to maximize overlapping collaboration windows across the US, UK, and Pune HQ.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 space-y-3">
                {[
                  ['wb_twilight', 'text-[#ff5722]', 'Wake Up to Reviewed PRs', 'While US teams wrap for the day, Pune pods advance builds, run automated test suites, and prepare PRs for your morning standup.'],
                  ['videocam', 'text-[#0045cc]', 'Concise Walkthrough Updates', 'Complex architectural choices come with clear Loom/demo context so reviews take minutes instead of marathon meetings.'],
                  ['chat', 'text-[#3f465c]', 'Direct Slack & GitHub Pairing', 'Zero intermediary ticket handoffs. Engineers collaborate directly on your channels during real overlapping hours.'],
                ].map(([icon, icColor, title, desc]) => (
                  <div key={title} className="p-4 rounded-2xl bg-white border border-[#e3e2e0]">
                    <div className="flex items-center gap-2.5 mb-1">
                      <span className={`material-symbols-outlined text-[20px] ${icColor}`}>{icon}</span>
                      <span className="text-sm font-bold text-[#1a1c1a]">{title}</span>
                    </div>
                    <p className="text-xs text-[#434656] leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-7 bg-[#121316] text-white p-6 lg:p-8 rounded-3xl space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-base font-bold">Timezone Alignment Matrix</span>
                  <span className="px-2.5 py-1 rounded-full bg-white/10 text-[#ffb693] font-mono text-[11px] font-bold">
                    Live Synchronized
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    ['US (EST / PST)', '4-5 Hours Overlap', 'bg-[#ff6b00] text-white', 'Morning Syncs · Sprint Kickoffs · Evening PR Reviews', '08:00 - 13:00 EST', 'text-[#ffb693]'],
                    ['UK & Europe (GMT / BST)', '5-6 Hours Overlap', 'bg-[#0057fb] text-white', 'Afternoon Pairing · Code Reviews · CI Signoff', '08:30 - 14:30 GMT', 'text-[#b6c4ff]'],
                    ['India (IST) — Pune HQ', 'Core Engine', 'bg-[#292a2d] text-[#cfbef4]', 'Deep Focus Engineering · Automated QA · Overnight Ship', '09:00 - 23:00 IST', 'text-[#cfbef4]'],
                  ].map(([title, badge, badgeCls, sub, windowTime, timeColor]) => (
                    <div key={title} className="p-4 rounded-2xl bg-[#1f1f23] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="text-sm font-bold flex items-center gap-2">
                          <span>{title}</span>
                          <span className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold ${badgeCls}`}>{badge}</span>
                        </div>
                        <div className="text-xs text-white/60 mt-0.5">{sub}</div>
                      </div>
                      <div className={`font-mono text-xs font-bold ${timeColor}`}>{windowTime}</div>
                    </div>
                  ))}
                </div>

                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-white/50 mb-2">
                    Daily Execution Cycle (IST Timeline)
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-full bg-[#1f1f23] text-center text-[10px] font-bold">
                    <div className="py-2 px-1 rounded-full bg-[#292a2d] text-[#cfbef4]">
                      09:00–13:00 IST<br /><span className="font-normal opacity-75">Deep Architecture</span>
                    </div>
                    <div className="py-2 px-1 rounded-full bg-[#0057fb] text-white">
                      13:00–18:30 IST<br /><span className="font-normal opacity-90">UK / EU Sync</span>
                    </div>
                    <div className="py-2 px-1 rounded-full bg-[#ff6b00] text-white">
                      18:30–23:00 IST<br /><span className="font-normal opacity-90">US Overlap</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. PARTNER WITH FOUNDERS CTA */}
        <section className="relative z-10 max-w-7xl mx-auto">
          <div className="bg-[#0F121C] text-white p-8 lg:p-14 rounded-3xl shadow-xl relative overflow-hidden">
            <div className="absolute -right-16 -bottom-16 w-56 h-56 opacity-10 pointer-events-none select-none text-[#ff5722]">
              <StarburstGlyph className="w-full h-full" />
            </div>
            <div className="relative z-10 max-w-4xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#ffb693] font-mono text-xs uppercase tracking-wider font-bold mb-4">
                <span className="material-symbols-outlined text-[16px]">handshake</span>
                <span>Direct Founder Access</span>
              </div>
              <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight mb-4">
                Partner With Founders Who Code.
              </h2>
              <p className="text-base sm:text-lg text-white/75 max-w-2xl leading-relaxed mb-8">
                Ready to audit your CI architecture, deploy QraftAI on your repos, or embed a senior engineering pod? Connect directly with Soubhik and Omkar without layers of sales reps.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={COMPANY.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#ff5722] text-white text-sm font-bold hover:opacity-95 shadow-lg transition-all"
                >
                  <span>Schedule 30-Min Founder Sync</span>
                  <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                </a>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white/10 text-white text-sm font-bold hover:bg-white/20 transition-all"
                >
                  <span className="material-symbols-outlined text-[18px] text-[#b6c4ff]">chat</span>
                  <span>WhatsApp Founders Directly</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-5 py-4 rounded-full bg-white/5 text-white/80 font-mono text-xs hover:text-white hover:bg-white/15 transition-all"
                >
                  <span className="material-symbols-outlined text-[16px]">content_copy</span>
                  <span>{copiedEmail ? 'Copied to Clipboard!' : COMPANY.email}</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
