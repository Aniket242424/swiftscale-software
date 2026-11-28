import React, { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import Navbar, { TopBar } from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppWidget from '../components/WhatsAppWidget';
import { COMPANY, EMAILJS_CONFIG, OPEN_ROLES } from '../data/swiftscaleData';

const POD_RADAR = [
  {
    code: '01',
    cat: 'ai',
    title: 'Agentic & LLM Pod',
    desc: 'Flagship QraftAI Engine · RAG & Deterministic Tools',
    slots: 'Active Hiring',
    badgeClass: 'bg-[#ff6b00] text-white',
    iconBg: 'bg-[#ff6b00]/20 text-[#ff6b00]',
    hoverTitle: 'group-hover:text-brand-primary',
  },
  {
    code: '02',
    cat: 'backend',
    title: 'SDET & Autonomous QA Core',
    desc: 'Selenium, Playwright, Java · Self-Healing CI Mesh',
    slots: 'Priority Opening',
    badgeClass: 'bg-[#0057fb] text-white',
    iconBg: 'bg-[#0057fb]/20 text-brand-periwinkle',
    hoverTitle: 'group-hover:text-brand-periwinkle',
  },
  {
    code: '03',
    cat: 'backend',
    title: 'Distributed Systems & Backend',
    desc: 'Python, Node.js, Redis, PostgreSQL & Cloud APIs',
    slots: 'Open Bench',
    badgeClass: 'bg-[#0d0e11] text-white',
    iconBg: 'bg-purple-400/20 text-purple-300',
    hoverTitle: 'group-hover:text-purple-300',
  },
  {
    code: '04',
    cat: 'frontend',
    title: 'Creative Frontend & Mobile Pod',
    desc: 'React, Next.js, TypeScript & React Native Craft',
    slots: 'Open Bench',
    badgeClass: 'bg-[#ff6b00] text-white',
    iconBg: 'bg-amber-400/20 text-amber-300',
    hoverTitle: 'group-hover:text-brand-primary',
  },
];

const PERKS = [
  {
    icon: 'architecture',
    iconClass: 'bg-[#ff6b00]/20 text-[#ff6b00]',
    title: 'Real Engineering Ownership',
    desc: 'You design architectures end-to-end. Zero handed-down rigid templates or bureaucratic ticketing silos.',
    foot: 'Founder-Level Architecture',
    footColor: 'text-brand-primary',
  },
  {
    icon: 'rocket_launch',
    iconClass: 'bg-[#0057fb]/20 text-brand-periwinkle',
    title: 'Build Proprietary IP (QraftAI)',
    desc: 'Split time between ambitious US/UK client platforms and our own autonomous AI & FinTech systems.',
    foot: 'Product + Service Mastery',
    footColor: 'text-brand-periwinkle',
  },
  {
    icon: 'schedule',
    iconClass: 'bg-purple-400/20 text-purple-300',
    title: 'Hybrid Studio + Overlap Balance',
    desc: 'Pune collaboration when deep architecture demands a whiteboard, remote deep work when shipping code.',
    foot: 'Clean IST / UK / US Windows',
    footColor: 'text-purple-300',
  },
  {
    icon: 'terminal',
    iconClass: 'bg-white/10 text-white',
    title: 'Modern Tooling, Zero Drag',
    desc: 'Playwright, FastAPI, Terraform, vectorized retrieval, proper GitHub CI — we kill tooling debt fast.',
    foot: 'CI/CD First Culture',
    footColor: 'text-[#e2bfb0]',
  },
  {
    icon: 'trending_up',
    iconClass: 'bg-amber-400/20 text-amber-300',
    title: 'Senior-Track Velocity',
    desc: 'Direct mentorship alongside 8+ year veterans with rapid ownership paths as pods expand.',
    foot: 'Zero Bureaucratic Caps',
    footColor: 'text-brand-primary',
  },
  {
    icon: 'forum',
    iconClass: 'bg-emerald-500/20 text-emerald-300',
    title: 'Direct Founder Access',
    desc: 'Review code, debate design decisions, and ship directly with Soubhik and Omkar every single week.',
    foot: 'Zero Middle Management',
    footColor: 'text-emerald-300',
  },
];

export default function CareersPage() {
  const [podFilter, setPodFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  const [fileName, setFileName] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: OPEN_ROLES[0].title,
    portfolio: '',
    hardestProblem: '',
  });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [errDetail, setErrDetail] = useState('');

  const filteredPods = podFilter === 'all' ? POD_RADAR : POD_RADAR.filter((p) => p.cat === podFilter);
  const filteredRoles = roleFilter === 'all' ? OPEN_ROLES : OPEN_ROLES.filter((r) => r.pod === roleFilter);

  const prefillAndScroll = (roleTitle) => {
    setForm((prev) => ({ ...prev, role: roleTitle }));
    document.getElementById('apply-fast-track')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrDetail('');

    const messageSummary = [
      `APPLICATION — ${form.role}`,
      '',
      `Name:            ${form.name}`,
      `Email:           ${form.email}`,
      `Phone:           ${form.phone}`,
      `Role Applied:    ${form.role}`,
      `Portfolio / Git: ${form.portfolio}`,
      `Attached CV ref: ${fileName || 'None attached inline'}`,
      '',
      'Hardest Technical Problem Solved:',
      form.hardestProblem,
    ].join('\n');

    try {
      emailjs.init(EMAILJS_CONFIG.publicKey);
      await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.careersTemplateId, {
        from_name: form.name,
        from_email: form.email,
        reply_to: form.email,
        phone: form.phone,
        subject: `Application — ${form.role} — ${form.name}`,
        position: form.role,
        linkedin: form.portfolio,
        message: messageSummary,
        to_name: 'SwiftScale Hiring Team',
      });
      setStatus('sent');
      setForm({ name: '', email: '', phone: '', role: OPEN_ROLES[0].title, portfolio: '', hardestProblem: '' });
      setFileName('');
    } catch (err) {
      setStatus('error');
      setErrDetail(err?.text || err?.message || '');
    }
  };

  return (
    <div className="min-h-screen bg-[#121316] text-[#e3e2e6]">
      <TopBar theme="dark" />
      <Navbar theme="dark" />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-24 space-y-20">
        {/* HERO SECTION (7:5 ASYMMETRIC SPLIT) */}
        <section className="relative w-full overflow-hidden rounded-[36px] bg-[#1b1b1f] p-7 md:p-12 shadow-xl border border-white/5">
          <div className="absolute -right-16 -top-20 select-none opacity-[0.03] pointer-events-none font-black text-[150px] md:text-[210px] tracking-tighter text-white">
            CRAFT
          </div>
          <div className="absolute -left-24 bottom-0 w-96 h-96 rounded-full bg-[#ff6b00]/10 blur-3xl pointer-events-none" />
          <div className="absolute right-12 top-1/4 w-80 h-80 rounded-full bg-[#0057fb]/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Editorial Column (7 Cols) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#292a2d] text-brand-primary font-mono text-[11px] uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b00] animate-ping" />
                  Pune HQ · Hybrid / Remote Overlap
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0057fb]/20 text-brand-periwinkle font-mono text-[11px] uppercase tracking-wider">
                  <span className="material-symbols-outlined text-[13px]">bolt</span>
                  Zero Middlemen · 100% Builders
                </span>
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.06]">
                  Build Autonomous AI &amp; High-Consequence Systems.
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffb693] via-[#ffdbcc] to-[#b6c4ff]">
                    No Fluff. Pure Craft.
                  </span>
                </h1>
                <p className="text-base sm:text-lg text-[#e2bfb0] max-w-2xl leading-relaxed">
                  We don&apos;t hire bodies for billing hours. We partner with high-ownership engineers, SDETs, and AI builders in Pune to scale{' '}
                  <span className="text-white font-semibold">QraftAI</span> and engineer mission-critical systems for US &amp; UK teams.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#open-roles"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#ff6b00] hover:bg-[#e05b00] text-white text-sm font-bold shadow-xl transition-all hover:-translate-y-0.5"
                >
                  <span>Explore {OPEN_ROLES.length} Open Roles</span>
                  <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[15px]">arrow_downward</span>
                  </span>
                </a>
                <a
                  href="#hiring-process"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#343538] hover:bg-[#38393c] text-white text-sm font-bold transition-all"
                >
                  <span className="material-symbols-outlined text-brand-primary text-[18px]">menu_book</span>
                  <span>The 4-Step Hiring Protocol</span>
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {[
                  ['Talent Density', 'Senior Only', 'No junior shuffling', 'text-brand-primary'],
                  ['Leadership', 'Founder-Led', 'Direct w/ Soubhik & Omkar', 'text-brand-periwinkle'],
                  ['Codebase', 'Own QraftAI', 'AI Product + US/UK Work', 'text-purple-300'],
                  ['Autonomy', 'Zero Bloat', 'Real PR ownership Day 1', 'text-amber-300'],
                ].map(([eyebrow, title, sub, color]) => (
                  <div key={eyebrow} className="p-3.5 rounded-2xl bg-[#1f1f23]/90 border border-white/5 space-y-1">
                    <span className={`font-mono text-[10px] block uppercase ${color}`}>{eyebrow}</span>
                    <span className="text-sm sm:text-base font-bold text-white block">{title}</span>
                    <p className="text-[11px] text-[#e2bfb0]">{sub}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Interactive Bento Unit: Live Engineering Pod Radar (5 Cols) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="lg:col-span-5 w-full space-y-4"
            >
              <div className="rounded-[28px] bg-[#1f1f23] p-6 shadow-xl border border-white/10 space-y-4">
                <div className="flex items-center justify-between pb-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-3 w-3 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0057fb] opacity-75" />
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-periwinkle" />
                    </span>
                    <span className="font-mono text-xs uppercase tracking-wider text-white font-bold">
                      Live Pod Capacity Radar
                    </span>
                  </div>
                  <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-[#343538] text-brand-periwinkle font-bold">
                    ACTIVE PODS
                  </span>
                </div>

                {/* Working Interactive Filter Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {[
                    ['all', 'All Pods'],
                    ['ai', 'AI & Agents'],
                    ['backend', 'SDET & Systems'],
                    ['frontend', 'Frontend & Mobile'],
                  ].map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setPodFilter(val)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all ${
                        podFilter === val
                          ? 'bg-[#ff6b00] text-white shadow-sm'
                          : 'bg-[#292a2d] hover:bg-[#38393c] text-[#e2bfb0] hover:text-white'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="space-y-2.5">
                  {filteredPods.map((pod) => (
                    <div
                      key={pod.code}
                      onClick={() => {
                        setRoleFilter(pod.cat === 'all' ? 'all' : pod.cat);
                        document.getElementById('open-roles')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="p-3.5 rounded-2xl bg-[#292a2d] hover:bg-[#38393c] transition-all group cursor-pointer flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className={`w-8 h-8 rounded-full ${pod.iconBg} flex items-center justify-center font-mono text-xs font-bold flex-shrink-0`}>
                          {pod.code}
                        </span>
                        <div className="min-w-0">
                          <h3 className={`text-sm font-bold text-white truncate ${pod.hoverTitle}`}>{pod.title}</h3>
                          <p className="font-mono text-[10px] text-[#e2bfb0] truncate">{pod.desc}</p>
                        </div>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full font-mono text-[10px] font-bold flex-shrink-0 ${pod.badgeClass}`}>
                        {pod.slots}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[#e2bfb0] font-mono text-[11px]">
                  <span>Fast feedback on every application</span>
                  <span className="text-brand-primary font-bold">Zero LeetCode Riddles</span>
                </div>
              </div>

              {/* Dual-Engine Operating Card */}
              <div className="rounded-3xl bg-gradient-to-r from-[#292a2d] via-[#1f1f23] to-[#292a2d] p-4 flex items-center justify-between shadow-md border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#0057fb] text-white flex items-center justify-center shadow-lg flex-shrink-0">
                    <span className="material-symbols-outlined text-[22px]">terminal</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Dual-Engine Operating Rhythm</p>
                    <p className="text-xs text-[#e2bfb0]">In-House AI SaaS · High-Stakes US/UK Systems</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ENGINEERING TENETS BENTO GRID */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-brand-primary uppercase tracking-widest block">How We Work</span>
              <h2 className="text-3xl font-extrabold text-white tracking-tight">The SwiftScale Engineering Tenets</h2>
            </div>
            <p className="text-sm text-[#e2bfb0] max-w-md">
              We rejected corporate IT agency rituals. You build real architecture with direct ownership, extreme clarity, and autonomous execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <div className="md:col-span-8 rounded-[28px] bg-[#1f1f23] p-8 flex flex-col justify-between space-y-6 border border-white/5">
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[11px] px-3 py-0.5 rounded-full bg-[#ff6b00] text-white font-bold">TENET 01</span>
                  <span className="font-mono text-xs text-[#e2bfb0]">CI/CD Continuous Velocity</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Code Ships to Production, Not Jira Limbo.
                </h3>
                <p className="text-sm sm:text-base text-[#e2bfb0] max-w-xl leading-relaxed">
                  Every engineer owns architectural outcomes from branch to production. We deploy continuously backed by automated, self-healing QraftAI and Playwright pipelines.
                </p>
              </div>
              <div className="rounded-2xl bg-[#0d0e11] p-4 font-mono text-xs text-[#e2bfb0] space-y-2 border border-white/5">
                <div className="flex items-center justify-between text-brand-periwinkle">
                  <span className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[14px]">alt_route</span>
                    main: QraftAI Agent + Core Platform CI
                  </span>
                  <span className="text-brand-primary font-bold">Green Build</span>
                </div>
                <div className="w-full bg-[#1f1f23] rounded-full h-1.5 overflow-hidden">
                  <div className="bg-gradient-to-r from-[#0057fb] via-[#ff6b00] to-[#ffb693] h-full w-full rounded-full" />
                </div>
              </div>
            </div>

            <div className="md:col-span-4 rounded-[28px] bg-[#1f1f23] p-8 flex flex-col justify-between border border-white/5">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] px-3 py-0.5 rounded-full bg-[#0057fb] text-white font-bold">TENET 02</span>
                  <span className="font-mono text-xs text-brand-periwinkle">Zero Bureaucracy</span>
                </div>
                <h3 className="text-xl font-bold text-white">Direct Founder Dialogue</h3>
                <p className="text-sm text-[#e2bfb0] leading-relaxed">
                  No non-technical middle managers translating specs poorly. Debate architecture directly with Soubhik Das and Omkar every single day.
                </p>
              </div>
              <div className="pt-4 flex items-center gap-2 text-brand-primary font-mono text-xs">
                <span className="material-symbols-outlined text-[18px]">forum</span>
                <span>Founder-Led Technical Standards</span>
              </div>
            </div>
          </div>
        </section>

        {/* PERKS BENTO */}
        <section className="rounded-[36px] bg-[#1b1b1f] p-7 md:p-12 border border-white/5 space-y-8">
          <div className="max-w-3xl space-y-2">
            <span className="font-mono text-xs text-brand-periwinkle uppercase tracking-widest">Why Build Here</span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">Craftsmanship Over Bureaucracy</h2>
            <p className="text-sm text-[#e2bfb0]">
              High ownership, modern stacks, direct product work on QraftAI, and real mentoring alongside senior practitioners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PERKS.map((perk) => (
              <div key={perk.title} className="p-6 rounded-2xl bg-[#1f1f23] space-y-3 border border-white/5 hover:bg-[#292a2d] transition-colors">
                <div className={`w-10 h-10 rounded-full ${perk.iconClass} flex items-center justify-center`}>
                  <span className="material-symbols-outlined text-[20px]">{perk.icon}</span>
                </div>
                <h3 className="text-lg font-bold text-white">{perk.title}</h3>
                <p className="text-xs sm:text-sm text-[#e2bfb0] leading-relaxed">{perk.desc}</p>
                <span className={`inline-block font-mono text-[11px] font-bold ${perk.footColor}`}>{perk.foot}</span>
              </div>
            ))}
          </div>
        </section>

        {/* OPEN POSITIONS */}
        <section id="open-roles" className="space-y-6 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-brand-primary uppercase tracking-widest block">Available Seats</span>
              <h2 className="text-3xl font-extrabold text-white tracking-tight">Open Engineering Positions</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                ['all', `All (${OPEN_ROLES.length})`],
                ['ai', 'AI / LLMs'],
                ['backend', 'SDET & Backend'],
                ['frontend', 'Frontend & Mobile'],
              ].map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setRoleFilter(k)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    roleFilter === k ? 'bg-[#0057fb] text-white' : 'bg-[#1f1f23] text-[#e2bfb0] hover:bg-[#292a2d]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredRoles.map((role) => (
              <div
                key={role.id}
                className="rounded-2xl bg-[#1f1f23] p-6 md:p-8 border border-white/5 hover:bg-[#292a2d] transition-all group"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                  <div className="space-y-3 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`px-3 py-1 rounded-full font-mono text-[10px] font-bold ${role.badgeStyle}`}>
                        {role.badge}
                      </span>
                      {role.meta.map((m) => (
                        <span key={m} className="px-3 py-1 rounded-full bg-[#343538] text-[#e2bfb0] font-mono text-[10px]">
                          {m}
                        </span>
                      ))}
                    </div>
                    <h3 className={`text-xl sm:text-2xl font-bold text-white transition-colors ${role.accentColor}`}>
                      {role.title}
                    </h3>
                    <p className="text-sm text-[#e2bfb0] leading-relaxed">{role.description}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {role.stack.map((tech) => (
                        <span key={tech} className="px-2.5 py-0.5 rounded bg-[#0d0e11] font-mono text-[11px] text-brand-periwinkle">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:text-right shrink-0 space-y-3">
                    <div>
                      <span className={`font-mono text-[11px] block ${role.compColor}`}>Track</span>
                      <span className="text-lg font-extrabold text-white">{role.comp}</span>
                      <span className="block font-mono text-[11px] text-[#e2bfb0]">{role.subComp}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => prefillAndScroll(role.title)}
                      className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold transition-all ${role.btnStyle}`}
                    >
                      <span>Apply Directly</span>
                      <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4-STEP ENGINEERING PROTOCOL */}
        <section id="hiring-process" className="rounded-[36px] bg-[#1b1b1f] p-7 md:p-12 border border-white/5 space-y-8 scroll-mt-24">
          <div className="max-w-3xl space-y-2">
            <span className="font-mono text-xs text-brand-primary uppercase tracking-widest">Fast &amp; Respectful Process</span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">The Swift 4-Step Engineering Protocol</h2>
            <p className="text-sm text-[#e2bfb0]">
              We respect your calendar. Direct conversations with builders — debug real systems, not arbitrary whiteboard riddles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              ['01', '20–30 Minutes', 'bg-[#ff6b00]/20 text-brand-primary', 'Technical Founder Chat', 'Direct conversation with Soubhik about frameworks you’ve built and systems you care about.'],
              ['02', 'Technical Deep Dive', 'bg-[#0057fb]/20 text-brand-periwinkle', 'Real Code & Architecture', 'Live walkthrough on Selenium/Playwright/React/Python design decisions and debugging real issues.'],
              ['03', 'Short Pairing', 'bg-purple-400/20 text-purple-300', 'Practical Pod Problem', 'Collaborate on a realistic product or automation scenario alongside our Pune engineering pod.'],
              ['04', 'Fast Turnaround', 'bg-[#ff6b00] text-white font-bold', 'Transparent Formal Offer', 'Clear role expectations, growth track, compensation, and direct start plan with zero dragging.'],
            ].map(([num, pill, pillStyle, title, desc]) => (
              <div key={num} className="p-6 rounded-2xl bg-[#1f1f23] space-y-2.5 border border-white/5">
                <span className="font-mono text-3xl text-white/25 font-black block">{num}</span>
                <div className={`inline-flex px-3 py-0.5 rounded-full font-mono text-[10px] ${pillStyle}`}>{pill}</div>
                <h3 className="text-base font-bold text-white">{title}</h3>
                <p className="text-xs text-[#e2bfb0] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAST-TRACK APPLICATION FORM */}
        <section id="apply-fast-track" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start scroll-mt-24">
          <div className="lg:col-span-7 rounded-[32px] bg-[#1f1f23] p-7 md:p-10 border border-white/5 space-y-6">
            <div className="space-y-1.5">
              <span className="font-mono text-xs text-brand-primary uppercase tracking-widest">Fast-Track Intake</span>
              <h2 className="text-3xl font-extrabold text-white tracking-tight">Apply Directly to the Founders</h2>
              <p className="text-sm text-[#e2bfb0]">
                Submissions arrive directly in Soubhik and Omkar&apos;s inbox via EmailJS — zero resume black holes.
              </p>
            </div>

            {status === 'sent' ? (
              <div className="p-8 rounded-2xl bg-[#0d0e11] text-center space-y-4 border border-emerald-500/30">
                <span className="material-symbols-outlined text-emerald-400 text-5xl">check_circle</span>
                <h3 className="text-xl font-bold text-white">Application Received!</h3>
                <p className="text-sm text-[#e2bfb0]">
                  Sent directly to Soubhik &amp; Omkar. Expect a reply within 48 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="px-6 py-2.5 rounded-full bg-[#ff6b00] text-white text-xs font-bold"
                >
                  Submit Another Role
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-mono text-[11px] text-white block">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Aarav Kulkarni"
                      className="w-full px-4 py-3 rounded-full bg-[#292a2d] text-white placeholder:text-white/35 border border-white/5 focus:outline-none focus:ring-2 focus:ring-brand-primary text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-mono text-[11px] text-white block">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@domain.com"
                      className="w-full px-4 py-3 rounded-full bg-[#292a2d] text-white placeholder:text-white/35 border border-white/5 focus:outline-none focus:ring-2 focus:ring-brand-primary text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-mono text-[11px] text-white block">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-full bg-[#292a2d] text-white placeholder:text-white/35 border border-white/5 focus:outline-none focus:ring-2 focus:ring-brand-primary text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-mono text-[11px] text-white block">Target Role *</label>
                    <select
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                      className="w-full px-4 py-3 rounded-full bg-[#292a2d] text-white border border-white/5 focus:outline-none focus:ring-2 focus:ring-brand-primary text-sm"
                    >
                      {OPEN_ROLES.map((r) => (
                        <option key={r.id} value={r.title}>{r.title}</option>
                      ))}
                      <option value="Open Application / General Builder">Open Application / General Builder</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-mono text-[11px] text-white block">GitHub / LinkedIn / Resume Link *</label>
                  <input
                    type="url"
                    required
                    value={form.portfolio}
                    onChange={(e) => setForm({ ...form, portfolio: e.target.value })}
                    placeholder="https://github.com/yourhandle or Drive resume link"
                    className="w-full px-4 py-3 rounded-full bg-[#292a2d] text-white placeholder:text-white/35 border border-white/5 focus:outline-none focus:ring-2 focus:ring-brand-primary text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-mono text-[11px] text-white block">
                    What is the hardest technical problem or system you built/debugged? *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={form.hardestProblem}
                    onChange={(e) => setForm({ ...form, hardestProblem: e.target.value })}
                    placeholder="Describe the framework, flaky test fix, or architecture abstraction..."
                    className="w-full px-4 py-3 rounded-2xl bg-[#292a2d] text-white placeholder:text-white/35 border border-white/5 focus:outline-none focus:ring-2 focus:ring-brand-primary text-sm resize-none"
                  />
                </div>

                {/* Optional filename note */}
                <div className="p-4 rounded-2xl bg-[#292a2d]/60 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="material-symbols-outlined text-[24px] text-brand-periwinkle">upload_file</span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate">
                        {fileName ? `Selected: ${fileName}` : 'Attach Resume Reference (Optional)'}
                      </p>
                      <p className="text-[11px] text-[#e2bfb0]">Or include Google Drive / LinkedIn link above</p>
                    </div>
                  </div>
                  <label className="px-4 py-1.5 rounded-full bg-[#1f1f23] hover:bg-[#38393c] text-white text-xs font-bold cursor-pointer flex-shrink-0">
                    Select File
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => setFileName(e.target.files?.[0]?.name || '')}
                    />
                  </label>
                </div>

                {status === 'error' && (
                  <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-xs text-red-200">
                    Could not submit automatically {errDetail ? `(${errDetail})` : ''}. Please{' '}
                    <a href={`mailto:${COMPANY.email}?subject=Career%20Application`} className="underline font-bold">
                      email {COMPANY.email}
                    </a>{' '}
                    directly!
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full py-4 px-6 rounded-full bg-[#ff6b00] hover:bg-[#e05b00] text-white text-sm font-bold shadow-xl flex items-center justify-center gap-2 transition-all disabled:opacity-60"
                >
                  <span>{status === 'sending' ? 'Transmitting to Founders...' : 'Send Application Directly to Founders'}</span>
                  <span className="material-symbols-outlined text-[18px]">send</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Direct Founder Channel + Pune Studio Card */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-[28px] bg-[#1f1f23] p-6 space-y-4 border border-white/5 shadow-lg">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#ff6b00]/20 text-[#ff6b00] flex items-center justify-center font-mono font-bold">
                  00
                </span>
                <div>
                  <h3 className="text-base font-bold text-white">Prefer Direct Contact?</h3>
                  <p className="text-xs text-[#e2bfb0]">Skip the form and reach our founders directly</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#0d0e11] space-y-2.5 font-mono text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#e2bfb0]">Founder Email:</span>
                  <a href={`mailto:${COMPANY.email}`} className="text-brand-primary hover:underline font-bold truncate">
                    {COMPANY.email}
                  </a>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#e2bfb0]">WhatsApp:</span>
                  <a href={COMPANY.whatsappHref} target="_blank" rel="noreferrer" className="text-brand-periwinkle hover:underline font-bold">
                    {COMPANY.phone}
                  </a>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#e2bfb0]">Location:</span>
                  <span className="text-white">Pune HQ, Maharashtra</span>
                </div>
              </div>

              <a
                href={COMPANY.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#0057fb] hover:bg-blue-600 text-white text-xs font-bold transition-all shadow-md"
              >
                <span className="material-symbols-outlined text-[16px]">calendar_month</span>
                <span>Schedule 15-Min Intro on Calendly</span>
              </a>
            </div>

            {/* Bespoke Architectural Pune Studio Graphic Card */}
            <div className="rounded-[28px] bg-[#1b1b1f] p-6 space-y-4 border border-white/5 shadow-lg overflow-hidden">
              <div className="relative w-full h-44 rounded-2xl overflow-hidden bg-gradient-to-br from-[#0d0e11] via-[#1b1b26] to-[#2a1a12] border border-white/10 p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="px-2.5 py-1 rounded-full bg-[#ff6b00]/20 text-brand-primary font-bold">
                    PUNE STUDIO // IST
                  </span>
                  <span className="text-emerald-400">● HYBRID HUB</span>
                </div>
                <div className="grid grid-cols-3 gap-2 my-auto">
                  <div className="h-14 rounded-xl bg-white/5 border border-white/10 p-2 flex flex-col justify-end font-mono text-[9px] text-white/70">
                    SDET Pod
                  </div>
                  <div className="h-14 rounded-xl bg-[#ff6b00]/15 border border-[#ff6b00]/30 p-2 flex flex-col justify-end font-mono text-[9px] text-brand-primary">
                    QraftAI Lab
                  </div>
                  <div className="h-14 rounded-xl bg-[#0057fb]/15 border border-[#0057fb]/30 p-2 flex flex-col justify-end font-mono text-[9px] text-brand-periwinkle">
                    US/UK Sync
                  </div>
                </div>
                <span className="font-mono text-[11px] text-white/75">High Agency · Zero Bureaucracy</span>
              </div>
              <div>
                <h4 className="text-base font-bold text-white">Built for Deep Flow</h4>
                <p className="text-xs text-[#e2bfb0] mt-1 leading-relaxed">
                  Uninterrupted morning build blocks, whiteboarding architecture directly with founders, and clean shipping velocity.
                </p>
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
