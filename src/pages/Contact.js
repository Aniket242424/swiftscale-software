import React, { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import Navbar, { TopBar } from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppWidget from '../components/WhatsAppWidget';
import { COMPANY, EMAILJS_CONFIG } from '../data/swiftscaleData';

const ENGAGEMENTS = [
  'QraftAI Live Demo',
  'Architecture Audit',
  'Dedicated Senior Pod',
  'Turnkey Product Build',
];
const TIMEZONES = ['EST', 'PST', 'GMT', 'IST'];
const SLOTS = ['09:30 AM', '11:00 AM', '02:30 PM', '04:00 PM'];

export default function ContactPage() {
  const [engagement, setEngagement] = useState(ENGAGEMENTS[0]);
  const [timezone, setTimezone] = useState('EST');
  const [slot, setSlot] = useState('09:30 AM');
  const [nda, setNda] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', company: '', context: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    const body = [
      `DISCOVERY CALL BRIEF (${engagement})`,
      `Name:            ${form.name}`,
      `Email:           ${form.email}`,
      `Company:         ${form.company || '—'}`,
      `Timezone & Slot: ${slot} (${timezone})`,
      `Mutual NDA Req:  ${nda ? 'Yes — attach prior to call' : 'No'}`,
      '',
      'Technical Context:',
      form.context || '—',
    ].join('\n');

    try {
      emailjs.init(EMAILJS_CONFIG.publicKey);
      await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.contactTemplateId, {
        from_name: form.name,
        from_email: form.email,
        reply_to: form.email,
        subject: `Discovery Call Request — ${engagement} (${form.name})`,
        message: body,
        to_name: 'SwiftScale Founders',
      });
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-[#121316] text-[#e3e2e6]">
      <TopBar theme="dark" />
      <Navbar theme="dark" />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-24 space-y-20">
        {/* HERO SECTION (7:5 ASYMMETRIC BENTO) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Hero Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 bg-[#1f1f23] rounded-[36px] p-8 lg:p-14 shadow-xl border border-white/5 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#ff6b00]/10 blur-3xl pointer-events-none" />
            <div className="space-y-6 relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#343538] text-brand-primary font-mono text-[11px] uppercase tracking-wider w-fit">
                <span className="w-2 h-2 rounded-full bg-[#ff6b00] animate-pulse" />
                <span>DIRECT FOUNDER ACCESS · ZERO SALES GATEKEEPERS</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.06]">
                Talk Directly to the Engineers Who Build.
              </h1>

              <p className="text-base sm:text-lg text-[#e2bfb0] max-w-2xl leading-relaxed">
                Skip the account executives and generic discovery-call scripts. Book a 30-minute technical sync directly with Soubhik Das and Omkar—whether architecting an AI system, scaling a SaaS platform, or deploying QraftAI.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-8 relative z-10">
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#292a2d] text-white text-xs font-bold">
                <span className="material-symbols-outlined text-[16px] text-brand-primary">verified_user</span>
                Mutual NDA First
              </span>
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#292a2d] text-white text-xs font-bold">
                <span className="material-symbols-outlined text-[16px] text-brand-periwinkle">bolt</span>
                Response &lt; 4 Hours
              </span>
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#292a2d] text-white text-xs font-bold">
                <span className="material-symbols-outlined text-[16px] text-purple-300">public</span>
                US (EST/PST) · UK (GMT/BST) · Pune (IST)
              </span>
            </div>
          </motion.div>

          {/* Right Live Dispatch Overlap Bento */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.12, duration: 0.6 }}
            className="lg:col-span-5 bg-[#292a2d] rounded-[36px] p-8 shadow-xl flex flex-col justify-between relative overflow-hidden border border-white/5"
          >
            <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-[#0057fb]/20 blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between gap-2 relative z-10">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff6b00] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#ff6b00]" />
                </span>
                <span className="font-mono text-xs text-white uppercase tracking-wider font-bold">Live Dispatch &amp; Overlap</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#ff6b00] text-white font-mono text-[10px] font-bold uppercase">
                Zero Junior Handoffs
              </span>
            </div>

            <div className="my-6 space-y-2.5 relative z-10">
              {[
                ['bg-brand-primary', 'Pune HQ', 'IST (UTC+5:30) · Core Pod', 'ACTIVE', 'bg-[#343538] text-brand-primary'],
                ['bg-brand-periwinkle', 'London', 'GMT / BST · Full Day Overlap', 'SYNC READY', 'bg-[#0057fb] text-white'],
                ['bg-purple-300', 'San Francisco', 'PST / EST · Morning & Evening', '4H+ WINDOW', 'bg-purple-400/20 text-purple-200'],
              ].map(([dot, city, sub, badge, badgeCls]) => (
                <div key={city} className="flex items-center justify-between p-3.5 rounded-2xl bg-[#1f1f23]">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`w-2 h-2 rounded-full ${dot}`} />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-white truncate">{city}</p>
                      <p className="text-xs text-[#e2bfb0]">{sub}</p>
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full font-mono text-[10px] font-bold ${badgeCls}`}>{badge}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 relative z-10">
              <svg aria-hidden="true" className="w-full h-11 text-brand-primary" fill="none" viewBox="0 0 320 44">
                <path
                  d="M4 34 C 54 34, 68 10, 118 10 C 168 10, 182 32, 232 22 C 268 15, 290 8, 316 12"
                  opacity="0.85"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                />
                <circle cx="118" cy="10" fill="currentColor" r="4.5" />
                <circle cx="232" cy="22" fill="currentColor" r="4.5" />
                <circle cx="316" cy="12" fill="currentColor" r="4.5" />
              </svg>
              <p className="text-xs text-[#e2bfb0] mt-1">
                Direct founder calendar &amp; Slack dispatch active across all three zones.
              </p>
            </div>
          </motion.div>
        </section>

        {/* INTERACTIVE BRIEF & SLOT + DIRECT FOUNDER CHANNELS */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Interactive Form (7 Cols) */}
          <div className="lg:col-span-7 bg-[#1f1f23] rounded-[36px] p-7 lg:p-12 shadow-xl border border-white/5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div>
                <span className="font-mono text-xs text-brand-primary uppercase tracking-wider">30-MIN DISCOVERY CALL</span>
                <h2 className="text-3xl font-extrabold text-white mt-1">Project Brief &amp; Slot</h2>
              </div>
              <a
                href={COMPANY.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-1.5 rounded-full bg-[#343538] hover:bg-[#0057fb] text-brand-periwinkle hover:text-white font-mono text-xs font-bold transition-colors"
              >
                Or Open Calendly Directly ↗
              </a>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 1. Engagement Type */}
              <div className="space-y-2">
                <label className="block font-mono text-xs text-[#e2bfb0] uppercase font-bold">1. Engagement Type</label>
                <div className="flex flex-wrap gap-2">
                  {ENGAGEMENTS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setEngagement(item)}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                        engagement === item
                          ? 'bg-[#ff6b00] text-white shadow-md'
                          : 'bg-[#292a2d] text-white hover:bg-[#343538]'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Timezone & 3. Preferred Slot */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-5 space-y-2">
                  <label className="block font-mono text-xs text-[#e2bfb0] uppercase font-bold">2. Timezone</label>
                  <div className="flex flex-wrap gap-1.5">
                    {TIMEZONES.map((tz) => (
                      <button
                        key={tz}
                        type="button"
                        onClick={() => setTimezone(tz)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                          timezone === tz
                            ? 'bg-[#0057fb] text-white'
                            : 'bg-[#292a2d] text-white hover:bg-[#343538]'
                        }`}
                      >
                        {tz}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-7 space-y-2">
                  <label className="block font-mono text-xs text-[#e2bfb0] uppercase font-bold">3. Preferred Slot</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {SLOTS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSlot(s)}
                        className={`px-2.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                          slot === s
                            ? 'bg-brand-primary text-[#561f00]'
                            : 'bg-[#292a2d] text-white hover:bg-[#343538]'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block font-mono text-xs text-[#e2bfb0]">Full Name *</label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Morgan"
                    className="w-full px-5 py-3 rounded-full bg-[#292a2d] text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#ff6b00] text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-mono text-xs text-[#e2bfb0]">Work Email *</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-5 py-3 rounded-full bg-[#292a2d] text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#ff6b00] text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block font-mono text-xs text-[#e2bfb0]">Company / Website</label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="https://company.com"
                  className="w-full px-5 py-3 rounded-full bg-[#292a2d] text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#ff6b00] text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-mono text-xs text-[#e2bfb0]">Brief Technical Context</label>
                <textarea
                  rows={3}
                  value={form.context}
                  onChange={(e) => setForm({ ...form, context: e.target.value })}
                  placeholder="Share your stack, timeline, or what you'd like to pressure-test on the call..."
                  className="w-full px-5 py-3 rounded-2xl bg-[#292a2d] text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#ff6b00] text-sm resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={nda}
                    onChange={(e) => setNda(e.target.checked)}
                    className="w-5 h-5 rounded bg-[#292a2d] text-[#ff6b00] focus:ring-0"
                  />
                  <span className="text-sm text-white">Send Mutual NDA before call</span>
                </label>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#ff6b00] hover:bg-[#e05b00] text-white text-sm font-bold shadow-lg transition-all disabled:opacity-60"
                >
                  <span>{status === 'sending' ? 'Sending...' : 'Confirm 30-Min Discovery Call'}</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>

              {status === 'sent' && (
                <div className="p-4 rounded-2xl bg-[#0057fb] text-white text-sm flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px]">check_circle</span>
                  <span>
                    Discovery brief logged ({engagement}, {slot} {timezone}). Soubhik &amp; Omkar will dispatch your invite within 4 hours.
                  </span>
                </div>
              )}

              {status === 'error' && (
                <div className="p-4 rounded-2xl bg-red-500/20 text-red-200 text-xs">
                  Couldn&apos;t deliver via form right now —{' '}
                  <a href={COMPANY.calendly} target="_blank" rel="noreferrer" className="underline font-bold">
                    book directly on Calendly
                  </a>{' '}
                  or email {COMPANY.email}.
                </div>
              )}
            </form>
          </div>

          {/* Right Cards Column (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Electric Blue Dispatch Card */}
            <div className="bg-[#0057fb] text-white rounded-[32px] p-7 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider opacity-85">DIRECT FOUNDER DISPATCH</span>
                <span className="material-symbols-outlined text-[20px]">terminal</span>
              </div>
              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-[#0d0e11]/30">
                  <p className="text-base font-bold">Soubhik Das</p>
                  <p className="text-xs opacity-85 mb-2">Co-Founder &amp; Chief Architect</p>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold underline underline-offset-4 hover:opacity-80 break-all"
                  >
                    <span className="material-symbols-outlined text-[15px]">mail</span>
                    <span>{COMPANY.email}</span>
                  </a>
                </div>
                <div className="p-4 rounded-2xl bg-[#0d0e11]/30">
                  <p className="text-base font-bold">Omkar</p>
                  <p className="text-xs opacity-85">Co-Founder — Product &amp; Ops</p>
                </div>
              </div>
            </div>

            {/* Lilac WhatsApp Card */}
            <div className="bg-[#cfbef4] text-[#362954] rounded-[32px] p-7 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider font-bold">INSTANT WHATSAPP &amp; PHONE</span>
                <span className="material-symbols-outlined text-[20px]">chat</span>
              </div>
              <p className="text-2xl font-extrabold">{COMPANY.phone}</p>
              <p className="text-sm opacity-90">
                Need an immediate architecture gut-check or urgent pod availability? Message us directly.
              </p>
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#362954] text-[#cfbef4] text-xs font-bold shadow-md hover:opacity-90 transition-opacity"
              >
                <span>Chat on WhatsApp</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            </div>

            {/* Stylized Geographic HQ Card */}
            <div className="bg-[#292a2d] rounded-[32px] p-7 shadow-xl space-y-4 border border-white/5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-brand-primary uppercase tracking-wider">PUNE HQ &amp; GLOBAL REACH</span>
                <span className="material-symbols-outlined text-[18px] text-brand-primary">location_on</span>
              </div>
              <p className="text-sm text-white font-medium">{COMPANY.hqLine}</p>
              <div className="w-full h-32 rounded-2xl bg-[#0d0e11] border border-white/10 relative overflow-hidden p-4 flex flex-col justify-between font-mono text-[11px]">
                <svg className="absolute inset-0 w-full h-full opacity-25" viewBox="0 0 360 120" fill="none">
                  <path d="M20 80 Q 120 20 185 65 T 340 35" stroke="#ff6b00" strokeWidth="2" strokeDasharray="4 4" />
                  <circle cx="185" cy="65" r="5" fill="#ff6b00" />
                  <circle cx="40" cy="70" r="3" fill="#b6c4ff" />
                  <circle cx="320" cy="40" r="3" fill="#b6c4ff" />
                </svg>
                <div className="relative z-10 flex justify-between text-brand-periwinkle text-[10px]">
                  <span>US (EST/PST)</span>
                  <span>UK (GMT)</span>
                </div>
                <div className="relative z-10 flex items-center gap-2 text-white font-bold">
                  <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
                  Pune Command Center · 18.5204° N, 73.8567° E
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3-STEP ONBOARDING */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-brand-primary uppercase tracking-wider">ZERO-TOIL ONBOARDING</span>
              <h2 className="text-3xl font-extrabold text-white mt-1">From First Call to Production Commit.</h2>
            </div>
            <p className="text-sm text-[#e2bfb0] max-w-md">
              No multi-week procurement mazes. Three crisp steps from technical sync to embedded delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <div className="md:col-span-5 bg-[#1f1f23] rounded-[32px] p-7 shadow-lg flex flex-col justify-between border border-white/5">
              <div className="flex items-center justify-between mb-6">
                <span className="text-5xl font-extrabold text-brand-primary">01</span>
                <span className="material-symbols-outlined text-[28px] text-[#ff6b00]">architecture</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">30-Min Technical Sync</h3>
                <p className="text-sm text-[#e2bfb0] leading-relaxed">
                  No fluff, architecture-first. We review your current stack, bottlenecks, or QraftAI integration goals live with the founders.
                </p>
              </div>
            </div>

            <div className="md:col-span-4 bg-[#292a2d] rounded-[32px] p-7 shadow-lg flex flex-col justify-between border border-white/5">
              <div className="flex items-center justify-between mb-6">
                <span className="text-5xl font-extrabold text-brand-periwinkle">02</span>
                <span className="material-symbols-outlined text-[28px] text-brand-periwinkle">description</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Architecture &amp; Scope Brief</h3>
                <p className="text-sm text-[#e2bfb0] leading-relaxed">
                  Delivered within 24 hours with clear milestones, sprint cadence, and transparent senior pod allocation.
                </p>
              </div>
            </div>

            <div className="md:col-span-3 bg-brand-primary text-[#561f00] rounded-[32px] p-7 shadow-lg flex flex-col justify-between">
              <div className="flex items-center justify-between mb-6">
                <span className="text-5xl font-extrabold">03</span>
                <span className="material-symbols-outlined text-[28px]">rocket_launch</span>
              </div>
              <div>
                <h3 className="text-xl font-extrabold mb-2">Direct Slack &amp; GitHub Kickoff</h3>
                <p className="text-sm font-medium opacity-90 leading-relaxed">
                  Senior pod embedded directly in your workflow, shipping reviewed PRs from week one.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* STRAIGHT ANSWERS FAQ */}
        <section className="space-y-6">
          <div>
            <span className="font-mono text-xs text-brand-periwinkle uppercase tracking-wider">ENGAGEMENT CLARITY</span>
            <h2 className="text-3xl font-extrabold text-white mt-1">Straight Answers Before We Meet.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <div className="md:col-span-7 bg-[#1f1f23] rounded-[28px] p-7 shadow-lg border border-white/5">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="material-symbols-outlined text-[20px] text-brand-primary">gavel</span>
                <h3 className="text-base font-bold text-white">Do you sign an NDA before we share details?</h3>
              </div>
              <p className="text-sm text-[#e2bfb0]">
                Yes. Keep the Mutual NDA toggle checked above and we&apos;ll send a signed mutual NDA prior to our 30-minute walkthrough.
              </p>
            </div>

            <div className="md:col-span-5 bg-[#292a2d] rounded-[28px] p-7 shadow-lg border border-white/5">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="material-symbols-outlined text-[20px] text-brand-periwinkle">schedule</span>
                <h3 className="text-base font-bold text-white">How do you handle US/UK timezone overlap?</h3>
              </div>
              <p className="text-sm text-[#e2bfb0]">
                Our Pune pods maintain dedicated daily overlap windows: broad overlap with UK (GMT/BST) and 4+ hours live sync with US (EST/PST).
              </p>
            </div>

            <div className="md:col-span-5 bg-[#292a2d] rounded-[28px] p-7 shadow-lg border border-white/5">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="material-symbols-outlined text-[20px] text-purple-300">engineering</span>
                <h3 className="text-base font-bold text-white">Who will actually be on the call?</h3>
              </div>
              <p className="text-sm text-[#e2bfb0]">
                You speak directly with Soubhik Das (Chief Architect) and/or Omkar (Product &amp; Ops)—the exact leaders who design and oversee delivery.
              </p>
            </div>

            <div className="md:col-span-7 bg-[#1f1f23] rounded-[28px] p-7 shadow-lg border border-white/5">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="material-symbols-outlined text-[20px] text-brand-primary">code_blocks</span>
                <h3 className="text-base font-bold text-white">Can we trial QraftAI on our own repo?</h3>
              </div>
              <p className="text-sm text-[#e2bfb0]">
                Absolutely. Choose &ldquo;QraftAI Live Demo&rdquo; above and we&apos;ll run a live walkthrough or scoped pilot on your web/mobile app and CI pipeline.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
