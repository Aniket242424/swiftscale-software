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

const PRINCIPLES = [
  {
    code: '01',
    title: 'Agentic Automation First',
    desc: 'Every product and QA pipeline is engineered for resilience—eliminating brittle manual scripts and reducing maintenance overhead.',
  },
  {
    code: '02',
    title: 'Senior Practitioners Only',
    desc: 'Clients collaborate directly with experienced builders led by Soubhik Das and Omkar—zero junior bait-and-switch.',
  },
  {
    code: '03',
    title: 'US & UK Time-Zone Aligned',
    desc: 'Structured overlap windows with UK (GMT/BST) and US (EST/PST) teams combined with transparent async PR walkthroughs.',
  },
  {
    code: '04',
    title: 'Product + Service Discipline',
    desc: 'Because we build and operate QraftAI, enterprise multi-agent platforms, and IDE security tooling in-house, client codebases receive production-grade rigor.',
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
    <div className="min-h-screen bg-[#FAF9F6] text-[#1a1c1a] relative overflow-x-hidden">
      <div className="absolute inset-0 grid-paper-light pointer-events-none opacity-45" />
      <TopBar />
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-14 space-y-12 relative z-10">
        {/* HERO SPLIT */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 bg-[#F4F3F0] p-6 sm:p-9 rounded-3xl border border-[#e3e2e0] flex flex-col justify-between"
          >
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-white text-[#ff5722] font-mono text-[11px] font-bold uppercase tracking-wider mb-4 border border-[#e3e2e0]">
                About SwiftScale Software · Pune, India
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1a1c1a] leading-tight tracking-tight mb-4">
                Engineers &amp; Builders.{' '}
                <span className="text-[#ff5722]">Not Outsourcing Brokers.</span>
              </h1>
              <p className="text-sm sm:text-base text-[#434656] leading-relaxed mb-6 max-w-2xl">
                Founded in {COMPANY.founded} in Pune, India, SwiftScale builds QraftAI and engineers production web, mobile, cloud, and automation systems for ambitious US, UK, and global teams.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={COMPANY.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#ff5722] text-white text-sm font-bold shadow-md hover:opacity-95"
              >
                <span>Speak With Founders</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
              <a
                href="#founders"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#1a1c1a] text-sm font-bold border border-[#e3e2e0]"
              >
                Meet Leadership ↓
              </a>
            </div>
          </motion.div>

          {/* LIVE CLOCKS PULSE CARD */}
          <div className="lg:col-span-5 relative bg-[#121316] text-white p-6 rounded-3xl shadow-xl overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-[#ffb693] font-bold">
                Global Time Zones
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>

            <div className="space-y-2 my-5">
              {[
                ['Pune (HQ)', 'IST', clocks.ist, 'text-[#ffb693]'],
                ['London', 'GMT/BST', clocks.lon, 'text-[#b6c4ff]'],
                ['San Francisco', 'PST', clocks.sf, 'text-[#cfbef4]'],
              ].map(([city, tz, time, cls]) => (
                <div key={city} className="flex items-center justify-between px-4 py-2.5 rounded-full bg-[#292a2d]">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">{city}</span>
                    <span className="text-[10px] font-mono text-white/50">{tz}</span>
                  </div>
                  <span className={`text-sm font-mono font-bold ${cls}`}>{time}</span>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-full bg-[#1b1b1f] flex items-center justify-between text-xs font-mono border border-white/5">
              <span className="text-white/70 pl-2">Founded {COMPANY.founded}</span>
              <span className="text-[#ff6b00] font-bold">US &amp; UK Active</span>
            </div>
          </div>
        </section>

        {/* FOUNDERS */}
        <section id="founders" className="space-y-5 scroll-mt-24">
          <div>
            <span className="font-mono text-xs text-[#ff5722] font-bold uppercase tracking-wider">Leadership</span>
            <h2 className="text-3xl font-extrabold text-[#1a1c1a] mt-1">Engineers at the Helm.</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 bg-[#141724] text-white p-6 sm:p-8 rounded-3xl flex flex-col justify-between space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#ff5e1e] via-[#7c3aed] to-[#0f52ff] flex items-center justify-center text-2xl font-black text-white shrink-0">
                  SD
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold">Soubhik Das</h3>
                  <p className="text-xs font-mono text-[#ff6b00] font-bold uppercase">
                    Co-Founder &amp; Engineering Lead · 8+ Yrs Enterprise Experience
                  </p>
                </div>
              </div>
              <p className="text-sm text-white/75 leading-relaxed">
                Senior SDET and software architect behind QraftAI, Secure Code Coach, and SwiftScale&apos;s multi-agent RAG architectures. Directs system architecture, automation frameworks, and product engineering across client builds.
              </p>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                {['Playwright / Selenium', 'Python / FastAPI', 'Node.js', 'React', 'AI Agents', 'AWS'].map((c) => (
                  <span key={c} className="px-2.5 py-1 rounded-full bg-white/10 text-white">{c}</span>
                ))}
              </div>
              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <a href={`mailto:${COMPANY.email}`} className="text-[#ffb693] hover:underline">{COMPANY.email}</a>
                <a href={COMPANY.calendly} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full bg-[#ff6b00] text-white font-bold">
                  Book Call
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-[#e3e2e0] flex flex-col justify-between space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0F52FF] to-[#FF5E1E] flex items-center justify-center text-2xl font-black text-white shrink-0">
                  OM
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold text-[#1a1c1a]">Omkar</h3>
                  <p className="text-xs font-mono text-[#0045cc] font-bold uppercase">
                    Co-Founder · Product Strategy &amp; Ops
                  </p>
                </div>
              </div>
              <p className="text-sm text-[#434656] leading-relaxed">
                Drives product direction, client onboarding, cross-border delivery clarity, and operations across US, UK, and Indian partnerships.
              </p>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                {['Product Strategy', 'Global Ops', 'Client Delivery', 'Partnerships'].map((d) => (
                  <span key={d} className="px-2.5 py-1 rounded-full bg-[#F4F3F0] text-[#1a1c1a]">{d}</span>
                ))}
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-mono">
                <span className="text-[#434656]">Direct Partner Desk</span>
                <a href={COMPANY.whatsappHref} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full bg-[#0d5bff] text-white font-bold">
                  WhatsApp Direct
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* OPERATING PRINCIPLES */}
        <section className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a1c1a]">How We Operate</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRINCIPLES.map((p) => (
              <div key={p.code} className="p-6 rounded-2xl bg-white border border-[#e3e2e0] space-y-2">
                <span className="font-mono text-xs font-bold text-[#ff5722]">{p.code}</span>
                <h3 className="text-base font-extrabold text-[#1a1c1a]">{p.title}</h3>
                <p className="text-xs sm:text-sm text-[#434656] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#0F121C] text-white p-7 sm:p-10 rounded-3xl relative overflow-hidden">
          <div className="absolute -right-12 -bottom-12 w-48 h-48 opacity-10 pointer-events-none text-[#ff5722]">
            <StarburstGlyph className="w-full h-full" />
          </div>
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold">Partner With Founders Who Ship Code.</h2>
              <p className="text-sm text-white/75">
                Audit your QA pipeline, try QraftAI, or scope a dedicated product build directly with Soubhik and Omkar.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a href={COMPANY.calendly} target="_blank" rel="noreferrer" className="px-6 py-3 rounded-full bg-[#ff5722] text-white text-sm font-bold">
                Schedule 30-Min Sync →
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="px-4 py-3 rounded-full bg-white/10 text-white/85 font-mono text-xs hover:bg-white/20"
              >
                {copiedEmail ? 'Copied!' : COMPANY.email}
              </button>
            </div>
          </div>
        </section>
      </div>

      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
