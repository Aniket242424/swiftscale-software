import React, { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import Navbar, { TopBar } from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppWidget from '../components/WhatsAppWidget';
import { COMPANY, EMAILJS_CONFIG } from '../data/swiftscaleData';

const ENGAGEMENTS = ['QraftAI Live Demo', 'Architecture Audit', 'Dedicated Team', 'Custom Build'];
const TIMEZONES = ['EST', 'PST', 'GMT', 'IST'];
const SLOTS = ['09:30 AM', '11:00 AM', '02:30 PM', '04:00 PM'];

export default function ContactPage() {
  const [engagement, setEngagement] = useState(ENGAGEMENTS[0]);
  const [timezone, setTimezone] = useState('EST');
  const [slot, setSlot] = useState('09:30 AM');
  const [nda, setNda] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', company: '', context: '' });
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    const body = [
      `DISCOVERY CALL BRIEF (${engagement})`,
      `Name:            ${form.name}`,
      `Email:           ${form.email}`,
      `Company:         ${form.company || '—'}`,
      `Timezone & Slot: ${slot} (${timezone})`,
      `Mutual NDA Req:  ${nda ? 'Yes' : 'No'}`,
      '',
      'Context:',
      form.context || '—',
    ].join('\n');

    try {
      emailjs.init(EMAILJS_CONFIG.publicKey);
      await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.contactTemplateId, {
        from_name: form.name,
        from_email: form.email,
        reply_to: form.email,
        subject: `Discovery Call — ${engagement} (${form.name})`,
        message: body,
        to_name: 'SwiftScale Founders',
      });
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-[#121316] text-[#e3e2e6] relative overflow-x-hidden">
      <div className="absolute inset-0 grid-paper pointer-events-none opacity-65" />
      <TopBar theme="dark" />
      <Navbar theme="dark" />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-16 space-y-12 relative z-10">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 bg-[#1f1f23] rounded-3xl p-6 sm:p-9 border border-white/5 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#343538] text-brand-primary font-mono text-[11px] uppercase">
                Contact &amp; Discovery
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Talk Directly to the Engineers Who Build.
              </h1>
              <p className="text-sm sm:text-base text-[#e2bfb0] leading-relaxed max-w-2xl">
                Book a 30-minute walkthrough directly with Soubhik Das and Omkar—whether exploring QraftAI, test automation, or custom product engineering.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Mutual NDA Ready', '24h Response', 'US (EST/PST) · UK (GMT) · Pune (IST)'].map((tag) => (
                <span key={tag} className="px-3.5 py-1.5 rounded-full bg-[#292a2d] text-white text-xs font-semibold">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="lg:col-span-5 bg-[#292a2d] rounded-3xl p-6 flex flex-col justify-between border border-white/5 space-y-4">
            <span className="font-mono text-xs text-white uppercase tracking-wider font-bold">Time Zone Overlap</span>
            <div className="space-y-2">
              {[
                ['Pune HQ (IST)', 'Core Studio', 'bg-[#343538] text-brand-primary'],
                ['London (GMT/BST)', 'Afternoon Overlap', 'bg-[#0057fb] text-white'],
                ['US (EST/PST)', 'Morning Sync Window', 'bg-purple-400/20 text-purple-200'],
              ].map(([city, label, badgeCls]) => (
                <div key={city} className="flex items-center justify-between p-3 rounded-2xl bg-[#1f1f23] text-xs">
                  <span className="font-bold text-white">{city}</span>
                  <span className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold ${badgeCls}`}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 bg-[#1f1f23] rounded-3xl p-6 sm:p-8 border border-white/5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-extrabold text-white">Send Brief or Request Call</h2>
              <a
                href={COMPANY.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-[#343538] hover:bg-[#0057fb] text-brand-periwinkle hover:text-white font-mono text-xs font-bold transition-colors"
              >
                Open Calendly Directly ↗
              </a>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block font-mono text-xs text-[#e2bfb0] uppercase font-bold">Topic</label>
                <div className="flex flex-wrap gap-1.5">
                  {ENGAGEMENTS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setEngagement(item)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold ${
                        engagement === item ? 'bg-[#ff6b00] text-white' : 'bg-[#292a2d] text-white hover:bg-[#343538]'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-mono text-xs text-[#e2bfb0] uppercase font-bold mb-1.5">Timezone</label>
                  <div className="flex flex-wrap gap-1.5">
                    {TIMEZONES.map((tz) => (
                      <button
                        key={tz}
                        type="button"
                        onClick={() => setTimezone(tz)}
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          timezone === tz ? 'bg-[#0057fb] text-white' : 'bg-[#292a2d] text-white'
                        }`}
                      >
                        {tz}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block font-mono text-xs text-[#e2bfb0] uppercase font-bold mb-1.5">Preferred Slot</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {SLOTS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSlot(s)}
                        className={`px-2 py-1 rounded-full text-xs font-bold ${
                          slot === s ? 'bg-brand-primary text-[#561f00]' : 'bg-[#292a2d] text-white'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Full Name *"
                  className="w-full px-4 py-2.5 rounded-full bg-[#292a2d] text-white placeholder:text-white/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff6b00]"
                />
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Work Email *"
                  className="w-full px-4 py-2.5 rounded-full bg-[#292a2d] text-white placeholder:text-white/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff6b00]"
                />
              </div>

              <input
                type="text"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="Company / Website"
                className="w-full px-4 py-2.5 rounded-full bg-[#292a2d] text-white placeholder:text-white/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff6b00]"
              />

              <textarea
                rows={3}
                value={form.context}
                onChange={(e) => setForm({ ...form, context: e.target.value })}
                placeholder="Share your stack, goals, or questions..."
                className="w-full px-4 py-2.5 rounded-2xl bg-[#292a2d] text-white placeholder:text-white/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff6b00] resize-none"
              />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <label className="inline-flex items-center gap-2 cursor-pointer select-none text-xs sm:text-sm text-white">
                  <input type="checkbox" checked={nda} onChange={(e) => setNda(e.target.checked)} className="w-4 h-4 rounded" />
                  <span>Send Mutual NDA before call</span>
                </label>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#ff6b00] hover:bg-[#e05b00] text-white text-sm font-bold disabled:opacity-60"
                >
                  <span>{status === 'sending' ? 'Sending...' : 'Request Call'}</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>

              {status === 'sent' && (
                <div className="p-3.5 rounded-2xl bg-[#0057fb] text-white text-xs sm:text-sm">
                  Request logged ({engagement}, {slot} {timezone}). Expect an invite within 24 hours.
                </div>
              )}

              {status === 'error' && (
                <div className="p-3.5 rounded-2xl bg-red-500/20 text-red-200 text-xs">
                  Couldn&apos;t send right now —{' '}
                  <a href={COMPANY.calendly} target="_blank" rel="noreferrer" className="underline font-bold">
                    book directly on Calendly
                  </a>{' '}
                  or email {COMPANY.email}.
                </div>
              )}
            </form>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="bg-[#0057fb] text-white rounded-3xl p-6 space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-wider opacity-85">Direct Channels</span>
              <div className="p-3.5 rounded-2xl bg-[#0d0e11]/30 space-y-1">
                <p className="font-bold">Soubhik Das</p>
                <a href={`mailto:${COMPANY.email}`} className="text-xs underline break-all">{COMPANY.email}</a>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#0d0e11]/30">
                <p className="font-bold">Omkar</p>
                <p className="text-xs opacity-85">Co-Founder · Product &amp; Ops</p>
              </div>
            </div>

            <div className="bg-[#cfbef4] text-[#362954] rounded-3xl p-6 space-y-3">
              <span className="font-mono text-[11px] uppercase font-bold">WhatsApp &amp; Phone</span>
              <p className="text-2xl font-extrabold">{COMPANY.phone}</p>
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#362954] text-[#cfbef4] text-xs font-bold"
              >
                <span>Chat on WhatsApp</span>
                <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
