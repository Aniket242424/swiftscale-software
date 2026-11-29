import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { InteractiveDeviceMockup } from './ArtisticVisuals';
import { COMPANY } from '../data/swiftscaleData';

const STACK_TICKER = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'Python / FastAPI', 'Java', 'C# .NET',
  'AWS', 'GCP', 'Kubernetes', 'Terraform', 'Playwright', 'Selenium', 'Appium',
  'Claude AI', 'GPT-4o', 'Gemini', 'React Native', 'Flutter', 'PostgreSQL', 'Redis',
];

export default function Hero() {
  return (
    <section className="relative pt-3 pb-4 overflow-hidden">
      <div className="absolute inset-0 grid-paper-light pointer-events-none opacity-60" />

      <div className="ghost-text text-[110px] md:text-[150px] -top-6 -right-4 text-indigo-400/15">
        Scale
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* LEFT HERO CARD (8 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 bg-white/95 backdrop-blur-md rounded-[30px] p-6 sm:p-9 border border-white shadow-clay relative overflow-hidden flex flex-col justify-between"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 w-64 h-64 rounded-full bg-gradient-to-br from-brand-amber/20 via-brand-sunset/10 to-transparent blur-3xl" />

            <div className="flex flex-wrap items-center justify-between gap-2 mb-5 relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F2EEFD] border border-violet-200">
                <span className="w-2 h-2 rounded-full bg-brand-sunset" />
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-violet-950">
                  Pune HQ · Serving US, UK &amp; Global Teams
                </span>
              </div>
              <span className="text-[11px] font-mono font-bold text-slate-400">
                EST · GMT · IST
              </span>
            </div>

            <div className="space-y-4 my-auto relative z-10">
              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-slate-950 leading-[1.08]">
                Autonomous AI Products{' '}
                <span className="font-newsreader italic font-normal text-slate-800">&amp;</span>{' '}
                <span className="bg-gradient-to-r from-brand-sunset via-brand-coral to-brand-blue bg-clip-text text-transparent">
                  Software Built to Scale.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                SwiftScale Software builds{' '}
                <a
                  href={COMPANY.qraftUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-slate-900 bg-amber-100/80 hover:bg-amber-200/80 px-1.5 py-0.5 rounded transition-colors"
                >
                  QraftAI
                </a>
                —our autonomous AI QA agent—alongside custom web apps, mobile platforms, cloud infrastructure, and test automation for US, UK, and global teams.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/services"
                  className="shadow-tactile-sunset inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-brand-sunset hover:bg-[#EE4E0E] text-white text-sm font-bold transition-all transform hover:-translate-y-0.5"
                >
                  <span>Explore Services</span>
                  <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </span>
                </Link>

                <a
                  href={COMPANY.qraftUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#EDE9FE] hover:bg-violet-200 text-brand-blue text-sm font-bold border border-violet-200/80 transition-all tactile-chip"
                >
                  <span className="material-symbols-outlined text-[17px] text-brand-sunset">auto_awesome</span>
                  <span>Try QraftAI Live</span>
                </a>

                <a
                  href={COMPANY.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 font-mono text-xs font-bold text-slate-600 hover:text-brand-sunset underline underline-offset-4 transition-colors"
                >
                  <span>Book a 30-Min Call</span>
                  <span className="material-symbols-outlined text-[13px]">calendar_month</span>
                </a>
              </div>
            </div>

            <div className="pt-5 mt-5 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs font-mono relative z-10">
              <span className="inline-flex items-center gap-1.5 bg-[#F6F4FE] px-3 py-1 rounded-full border border-violet-100 font-semibold text-slate-700">
                <span className="material-symbols-outlined text-brand-blue text-[15px]">verified</span>
                8+ Yrs Engineering Leadership
              </span>
              <span className="inline-flex items-center gap-1.5 bg-amber-50 px-3 py-1 rounded-full border border-amber-200 text-amber-950 font-semibold">
                <span className="material-symbols-outlined text-brand-amber text-[15px]">bolt</span>
                Direct Senior Execution
              </span>
              <span className="inline-flex items-center gap-1.5 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 text-emerald-950 font-semibold">
                <span className="material-symbols-outlined text-emerald-600 text-[15px]">public</span>
                US &amp; UK Time-Zone Aligned
              </span>
            </div>
          </motion.div>

          {/* RIGHT INTERACTIVE SIMULATOR (4 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <InteractiveDeviceMockup />
          </motion.div>
        </div>

        {/* Tech Constellation Marquee (pauses on hover) */}
        <div className="mt-6 ticker-wrap">
          <div className="flex gap-3 animate-ticker whitespace-nowrap w-max py-1">
            {[...STACK_TICKER, ...STACK_TICKER].map((tech, idx) => (
              <div
                key={idx}
                className="tech-badge text-slate-800 shadow-sm flex-shrink-0 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-sunset/60 hover:shadow-md cursor-default"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brand-sunset" />
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
