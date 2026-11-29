import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { COMPANY } from '../data/swiftscaleData';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(COMPANY.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="max-w-7xl mx-auto px-4 pt-4 pb-12">
      <div className="rounded-[30px] bg-white p-6 sm:p-10 border border-white shadow-clay relative overflow-hidden">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-amber/20 blur-3xl" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block text-xs font-mono font-bold uppercase tracking-wider text-brand-sunset bg-orange-100 px-3 py-1 rounded-full border border-orange-200">
              Let&apos;s Talk
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight leading-tight">
              Ready to Build or Automate With SwiftScale?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
              Book a free 30-minute discovery call directly with our founders or send over your project brief. Response within 24 hours.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={COMPANY.calendly}
                rel="noreferrer"
                target="_blank"
                className="shadow-tactile-sunset inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-sunset hover:bg-[#EE4E0E] text-white text-sm font-bold transition-all"
              >
                <span>Book 30-Min Discovery Call</span>
                <span className="material-symbols-outlined text-[16px]">calendar_today</span>
              </a>

              <a
                href={COMPANY.whatsappHref}
                rel="noreferrer"
                target="_blank"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#EDE9FE] hover:bg-violet-200 text-brand-blue text-sm font-bold border border-violet-200 transition-colors"
              >
                <span className="material-symbols-outlined text-[17px] text-brand-sunset">chat</span>
                <span>WhatsApp Direct</span>
              </a>

              <Link
                to="/contact"
                className="font-mono text-xs font-bold text-slate-600 hover:text-brand-sunset underline underline-offset-4 px-2"
              >
                Full Contact Form →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#0F121C] text-white p-6 rounded-[24px] space-y-3.5 border border-white/10 shadow-tactile">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-bold text-white">Direct Contact</h4>
              <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950 px-2 py-0.5 rounded-full">
                PUNE · EST · GMT
              </span>
            </div>

            <div className="space-y-2.5 font-mono text-xs">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="material-symbols-outlined text-[18px] text-blue-400 flex-shrink-0">mail</span>
                  <a className="font-bold text-white hover:text-brand-peach truncate" href={`mailto:${COMPANY.email}`}>
                    {COMPANY.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy Email"
                  className="inline-flex items-center gap-1.5 text-white/60 hover:text-brand-peach flex-shrink-0"
                >
                  <AnimatePresence mode="wait">
                    {copied && (
                      <motion.span
                        key="copied-pill"
                        initial={{ opacity: 0, x: 6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -4 }}
                        transition={{ duration: 0.16 }}
                        className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold"
                      >
                        Copied!
                      </motion.span>
                    )}
                  </AnimatePresence>
                  <span className="material-symbols-outlined text-[15px]">
                    {copied ? 'check' : 'content_copy'}
                  </span>
                </button>
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
                <span className="material-symbols-outlined text-[18px] text-brand-sunset">call</span>
                <a className="font-bold text-white hover:text-brand-peach" href={COMPANY.phoneHref}>
                  {COMPANY.phone}
                </a>
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
                <span className="material-symbols-outlined text-[18px] text-purple-400">location_on</span>
                <span className="font-bold text-white">{COMPANY.hqLine}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
