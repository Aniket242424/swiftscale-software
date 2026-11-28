import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { COMPANY } from '../data/swiftscaleData';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(COMPANY.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="max-w-7xl mx-auto px-4 pt-6 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="rounded-[44px] bg-white p-8 md:p-14 border border-white shadow-clay relative overflow-hidden"
      >
        {/* Ambient Refractions */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-amber/25 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 -bottom-24 h-80 w-80 rounded-full bg-violet-400/25 blur-3xl" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          {/* Left Call Text (7 Cols) */}
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block text-xs font-mono font-bold uppercase tracking-wider text-brand-sunset bg-orange-100 px-3.5 py-1.5 rounded-full border border-orange-200">
              Immediate Availability
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight">
              Ready to Build Intelligent Software That Scales?
            </h2>
            <p className="text-base text-slate-600 max-w-xl leading-relaxed">
              Skip the sales layers. Book an architectural discovery call with our founders or send a structured technical brief. We typically respond in under 4 hours.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-3">
              <a
                href={COMPANY.calendly}
                rel="noreferrer"
                target="_blank"
                className="shadow-tactile-sunset inline-flex items-center gap-3 px-8 py-4 rounded-full bg-brand-sunset hover:bg-[#EE4E0E] text-white text-sm font-bold transition-all group"
              >
                <span>Book a 30-Min Discovery Call</span>
                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:rotate-12 transition-transform">
                  <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                </span>
              </a>

              <a
                href={COMPANY.whatsappHref}
                rel="noreferrer"
                target="_blank"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-[#EDE9FE] hover:bg-violet-200 text-brand-blue text-sm font-bold border border-violet-200 transition-colors"
              >
                <span className="material-symbols-outlined text-[19px] text-brand-sunset">chat</span>
                <span>WhatsApp Us Direct</span>
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-2 font-mono text-xs font-bold text-slate-600 hover:text-brand-sunset underline underline-offset-4 transition-colors"
              >
                <span>Submit Project Brief →</span>
              </Link>
            </div>
          </div>

          {/* Right Direct Founder Dispatch Dark Slab (5 Cols) */}
          <div className="lg:col-span-5 bg-[#0F121C] text-white p-8 rounded-[36px] space-y-5 border border-white/10 shadow-tactile">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-bold text-white">Direct Founder Dispatch</h4>
              <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950 px-2.5 py-0.5 rounded-full border border-emerald-500/40">
                ONLINE
              </span>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-[18px]">mail</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[9px] text-white/50 uppercase">Email</span>
                    <a
                      className="font-bold text-white hover:text-brand-peach truncate"
                      href={`mailto:${COMPANY.email}`}
                    >
                      {COMPANY.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy Email"
                  className="text-white/50 hover:text-brand-peach flex-shrink-0"
                  title="Copy email"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    {copied ? 'check' : 'content_copy'}
                  </span>
                </button>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-orange-500/20 text-brand-sunset flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-[18px]">call</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] text-white/50 uppercase">Phone / WhatsApp</span>
                  <a className="font-bold text-white hover:text-brand-peach" href={COMPANY.phoneHref}>
                    {COMPANY.phone}
                  </a>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-[18px]">location_on</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] text-white/50 uppercase">Engineering HQ</span>
                  <span className="font-bold text-white">{COMPANY.location}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-white/60 font-mono text-[11px]">
              <span>Active Time Zones: EST · PST · GMT · IST</span>
              <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                Live
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
