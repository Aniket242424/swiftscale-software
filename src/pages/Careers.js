import React, { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import Navbar, { TopBar } from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppWidget from '../components/WhatsAppWidget';
import { COMPANY, EMAILJS_CONFIG, OPEN_ROLES } from '../data/swiftscaleData';

const PERKS = [
  { icon: 'architecture', title: 'Real Engineering Ownership', desc: 'Design frameworks and architecture end-to-end rather than working inside a bureaucratic ticket queue.' },
  { icon: 'smart_toy', title: 'Build QraftAI & Client Products', desc: 'Work across both our own autonomous AI QA product and real US/UK production software builds.' },
  { icon: 'home_work', title: 'Hybrid Flexibility from Pune', desc: 'In-person collaboration in Pune when useful, uninterrupted focus from home when shipping.' },
  { icon: 'trending_up', title: 'Senior-Track Mentorship', desc: 'Work directly with 8+ year veterans, sharpen architecture reviews, and grow into lead roles.' },
];

export default function CareersPage() {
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
  const [status, setStatus] = useState('idle');
  const [errDetail, setErrDetail] = useState('');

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
      'Experience / Problem Solved:',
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
    <div className="min-h-screen bg-[#121316] text-[#e3e2e6] relative overflow-x-hidden">
      <div className="absolute inset-0 grid-paper pointer-events-none opacity-65" />
      <TopBar theme="dark" />
      <Navbar theme="dark" />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-16 space-y-12 relative z-10">
        {/* HERO */}
        <section className="rounded-3xl bg-[#1b1b1f] p-6 sm:p-9 border border-white/5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-4"
          >
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#292a2d] text-brand-primary font-mono text-[11px] uppercase">
              Pune HQ · Hybrid Engineering Roles
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Build AI Products &amp;{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffb693] to-[#b6c4ff]">
                Real Software With Us.
              </span>
            </h1>
            <p className="text-sm sm:text-base text-[#e2bfb0] leading-relaxed max-w-2xl">
              Join our Pune engineering team working on QraftAI, algorithmic systems, and software for US &amp; UK clients. Direct collaboration with Soubhik and Omkar from day one.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#open-roles"
                className="px-6 py-3 rounded-full bg-[#ff6b00] hover:bg-[#e05b00] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2"
              >
                <span>See {OPEN_ROLES.length} Open Roles</span>
                <span className="material-symbols-outlined text-[16px]">arrow_downward</span>
              </a>
              <a
                href="#hiring-process"
                className="px-5 py-3 rounded-full bg-[#292a2d] hover:bg-[#343538] text-white text-xs sm:text-sm font-bold"
              >
                Hiring Process
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PERKS.map((perk) => (
              <div key={perk.title} className="p-4 rounded-2xl bg-[#1f1f23] border border-white/5 space-y-1.5">
                <span className="material-symbols-outlined text-brand-primary text-[20px]">{perk.icon}</span>
                <h3 className="text-sm font-bold text-white">{perk.title}</h3>
                <p className="text-xs text-[#e2bfb0] leading-relaxed">{perk.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* OPEN POSITIONS */}
        <section id="open-roles" className="space-y-5 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div>
              <span className="font-mono text-xs text-brand-primary uppercase">Open Positions</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Roles at SwiftScale</h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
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
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold ${roleFilter === k ? 'bg-[#0057fb] text-white' : 'bg-[#1f1f23] text-[#e2bfb0] hover:bg-[#292a2d]'
                    }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3.5">
            {filteredRoles.map((role) => (
              <div key={role.id} className="rounded-2xl bg-[#1f1f23] p-5 sm:p-6 border border-white/5 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="space-y-2 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold ${role.badgeStyle}`}>
                      {role.badge}
                    </span>
                    {role.meta.map((m) => (
                      <span key={m} className="px-2.5 py-0.5 rounded-full bg-[#343538] text-[#e2bfb0] font-mono text-[10px]">
                        {m}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">{role.title}</h3>
                  <p className="text-xs sm:text-sm text-[#e2bfb0] leading-relaxed">{role.description}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {role.stack.map((tech) => (
                      <span key={tech} className="px-2.5 py-0.5 rounded bg-[#0d0e11] font-mono text-[11px] text-brand-periwinkle">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => prefillAndScroll(role.title)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all ${role.btnStyle}`}
                  >
                    <span>Apply Now</span>
                    <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* HIRING PROCESS */}
        <section id="hiring-process" className="rounded-3xl bg-[#1b1b1f] p-6 sm:p-8 border border-white/5 space-y-5 scroll-mt-24">
          <div>
            <span className="font-mono text-xs text-brand-primary uppercase">3-Step Process</span>
            <h2 className="text-2xl font-extrabold text-white mt-1">How We Hire</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              ['01', '20-Min Intro Call', 'Quick chat about your background, frameworks built, and what you want to work on next.'],
              ['02', 'Technical Discussion', 'Live conversation on core engineering design decisions and debugging real code—no trick riddles.'],
              ['03', 'Practical Pairing + Offer', 'Short practical session on a realistic automation or system task, followed by fast decision & offer.'],
            ].map(([num, title, desc]) => (
              <div key={num} className="p-5 rounded-2xl bg-[#1f1f23] border border-white/5 space-y-1.5">
                <span className="font-mono text-xl font-black text-brand-primary">{num}</span>
                <h3 className="text-base font-bold text-white">{title}</h3>
                <p className="text-xs text-[#e2bfb0] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* APPLICATION FORM */}
        <section id="apply-fast-track" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start scroll-mt-24">
          <div className="lg:col-span-7 rounded-3xl bg-[#1f1f23] p-6 sm:p-8 border border-white/5 space-y-5">
            <div>
              <span className="font-mono text-xs text-brand-primary uppercase">Direct Application</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Apply Directly to the Founders</h2>
            </div>

            {status === 'sent' ? (
              <div className="p-6 rounded-2xl bg-[#0d0e11] text-center space-y-3 border border-emerald-500/30">
                <span className="material-symbols-outlined text-emerald-400 text-4xl">check_circle</span>
                <h3 className="text-lg font-bold text-white">Application Received!</h3>
                <p className="text-xs text-[#e2bfb0]">Sent directly to {COMPANY.email}. We will review and reach out shortly.</p>
                <button type="button" onClick={() => setStatus('idle')} className="px-5 py-2 rounded-full bg-[#ff6b00] text-white text-xs font-bold">
                  Apply for Another Role
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="font-mono text-[11px] text-white block mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-4 py-2.5 rounded-full bg-[#292a2d] text-white placeholder:text-white/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff6b00]"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[11px] text-white block mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@domain.com"
                      className="w-full px-4 py-2.5 rounded-full bg-[#292a2d] text-white placeholder:text-white/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff6b00]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="font-mono text-[11px] text-white block mb-1">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 rounded-full bg-[#292a2d] text-white placeholder:text-white/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff6b00]"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[11px] text-white block mb-1">Target Role *</label>
                    <select
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-full bg-[#292a2d] text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#ff6b00]"
                    >
                      {OPEN_ROLES.map((r) => (
                        <option key={r.id} value={r.title}>{r.title}</option>
                      ))}
                      <option value="Open Application">Open Application</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-mono text-[11px] text-white block mb-1">GitHub / LinkedIn / Resume Link *</label>
                  <input
                    type="url"
                    required
                    value={form.portfolio}
                    onChange={(e) => setForm({ ...form, portfolio: e.target.value })}
                    placeholder="https://github.com/..."
                    className="w-full px-4 py-2.5 rounded-full bg-[#292a2d] text-white placeholder:text-white/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff6b00]"
                  />
                </div>

                <div>
                  <label className="font-mono text-[11px] text-white block mb-1">Brief Note / Key System Built *</label>
                  <textarea
                    required
                    rows={3}
                    value={form.hardestProblem}
                    onChange={(e) => setForm({ ...form, hardestProblem: e.target.value })}
                    placeholder="Share frameworks you've designed or systems you've shipped..."
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#292a2d] text-white placeholder:text-white/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff6b00] resize-none"
                  />
                </div>

                <div className="p-3 rounded-2xl bg-[#292a2d]/60 flex items-center justify-between gap-3">
                  <span className="text-xs text-[#e2bfb0] truncate">
                    {fileName ? `Selected: ${fileName}` : 'Attach Resume Reference (Optional)'}
                  </span>
                  <label className="px-3.5 py-1.5 rounded-full bg-[#1f1f23] hover:bg-[#38393c] text-white text-xs font-bold cursor-pointer flex-shrink-0">
                    Browse
                    <input type="file" className="hidden" onChange={(e) => setFileName(e.target.files?.[0]?.name || '')} />
                  </label>
                </div>

                {status === 'error' && (
                  <div className="p-3 rounded-xl bg-red-500/15 text-xs text-red-200">
                    Failed to submit automatically {errDetail ? `(${errDetail})` : ''}. Email{' '}
                    <a href={`mailto:${COMPANY.email}`} className="underline font-bold">{COMPANY.email}</a> directly.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full py-3.5 rounded-full bg-[#ff6b00] hover:bg-[#e05b00] text-white text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <span>{status === 'sending' ? 'Sending...' : 'Send Application'}</span>
                  <span className="material-symbols-outlined text-[16px]">send</span>
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-[#1f1f23] p-6 space-y-4 border border-white/5">
            <h3 className="text-lg font-bold text-white">Direct Contact</h3>
            <div className="p-4 rounded-2xl bg-[#0d0e11] space-y-2.5 font-mono text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-[#e2bfb0]">Email:</span>
                <a href={`mailto:${COMPANY.email}`} className="text-brand-primary font-bold truncate">{COMPANY.email}</a>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#e2bfb0]">WhatsApp:</span>
                <a href={COMPANY.whatsappHref} target="_blank" rel="noreferrer" className="text-brand-periwinkle font-bold">{COMPANY.phone}</a>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#e2bfb0]">Office:</span>
                <span className="text-white">Pune, Maharashtra</span>
              </div>
            </div>
            <a
              href={COMPANY.calendly}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#0057fb] hover:bg-blue-600 text-white text-xs font-bold"
            >
              <span className="material-symbols-outlined text-[16px]">calendar_month</span>
              <span>Schedule Intro on Calendly</span>
            </a>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
