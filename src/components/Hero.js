import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { InteractiveDeviceMockup } from './ArtisticVisuals';
import { COMPANY } from '../data/swiftscaleData';

const STACK_TICKER = [
  'React', 'Next.js 14', 'TypeScript', 'Node.js', 'Python / FastAPI', 'Java', 'C# .NET',
  'AWS', 'GCP', 'Kubernetes', 'Terraform', 'Playwright', 'Selenium', 'Appium',
  'Claude AI', 'GPT-4o', 'Gemini', 'React Native', 'Flutter', 'PostgreSQL', 'Redis',
];

export default function Hero() {
  return (
    <section className="relative pt-3 lg:pt-6 pb-8 overflow-hidden">
      {/* Grid paper light texture */}
      <div className="absolute inset-0 grid-paper-light pointer-events-none opacity-65" />

      {/* Ghost Background Architectural Watermarks */}
      <div className="ghost-text text-[130px] md:text-[185px] -top-8 -right-4 text-indigo-400/20">
        Scale
      </div>
      <div className="ghost-text text-[120px] md:text-[165px] top-[500px] -left-8 text-brand-amber/15">
        Sync
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Asymmetrical 8:4 Bento Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          {/* LEFT DOMINANT HERO BENTO (8 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 bg-white/95 backdrop-blur-md rounded-[42px] p-8 md:p-14 border border-white shadow-clay relative overflow-hidden flex flex-col justify-between min-h-[580px]"
          >
            {/* Diagonal Ambient Glow */}
            <div className="pointer-events-none absolute -right-24 -top-24 w-80 h-80 rounded-full bg-gradient-to-br from-brand-amber/20 via-brand-sunset/15 to-transparent blur-3xl" />

            {/* Top Meta Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-8 relative z-10">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#F2EEFD] border border-violet-200">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-sunset animate-pulse" />
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-violet-950">
                  AI Products &amp; Global Software Engineering · US · UK · India
                </span>
              </div>
              <span className="text-xs font-mono font-bold text-slate-400">
                EST // GMT // IST OVERLAP
              </span>
            </div>

            {/* Mixed Editorial Headline */}
            <div className="space-y-6 my-auto relative z-10">
              <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-extrabold tracking-tight text-slate-950 leading-[1.07]">
                We Build{' '}
                <span className="bg-gradient-to-r from-brand-sunset via-brand-coral to-brand-blue bg-clip-text text-transparent underline decoration-brand-amber decoration-4 underline-offset-8">
                  Autonomous AI Products
                </span>{' '}
                <span className="font-newsreader italic font-normal text-slate-800">&amp;</span>{' '}
                Enterprise Software That Scales.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                SwiftScale Software is an engineering-first technology company. We build flagship AI products like{' '}
                <a
                  href={COMPANY.qraftUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-slate-900 bg-amber-100/80 hover:bg-amber-200/80 px-1.5 py-0.5 rounded transition-colors"
                >
                  QraftAI
                </a>{' '}
                and partner with ambitious US, UK, and global businesses to architect, build, test, and scale production software across every modern tech stack.
              </p>

              {/* Asymmetrical 3-Rhythm CTAs */}
              <div className="pt-4 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/services"
                  className="shadow-tactile-sunset inline-flex items-center gap-3 px-8 py-4 rounded-full bg-brand-sunset hover:bg-[#EE4E0E] text-white text-sm font-bold transition-all transform hover:-translate-y-0.5"
                >
                  <span>Explore Our Services</span>
                  <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                  </span>
                </Link>

                <a
                  href={COMPANY.qraftUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-[#EDE9FE] hover:bg-violet-200 text-brand-blue text-sm font-bold border border-violet-200/80 transition-all tactile-chip"
                >
                  <span className="material-symbols-outlined text-[19px] text-brand-sunset">auto_awesome</span>
                  <span>Meet QraftAI (Flagship Product)</span>
                </a>

                <a
                  href={COMPANY.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 font-mono text-xs font-bold text-slate-600 hover:text-brand-sunset underline underline-offset-4 transition-colors"
                >
                  <span>Book a 30-Min Discovery Call</span>
                  <span className="material-symbols-outlined text-[13px]">calendar_month</span>
                </a>
              </div>
            </div>

            {/* Bottom Trust Strip */}
            <div className="pt-8 mt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs font-mono relative z-10">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 bg-[#F6F4FE] px-3.5 py-1.5 rounded-full border border-violet-100 font-semibold text-slate-700">
                  <span className="material-symbols-outlined text-brand-blue text-[17px]">verified</span>
                  Zero Junior Handoffs
                </span>
                <span className="inline-flex items-center gap-1.5 bg-amber-50 px-3.5 py-1.5 rounded-full border border-amber-200 text-amber-950 font-semibold">
                  <span className="material-symbols-outlined text-brand-amber text-[17px]">bolt</span>
                  Pune HQ · US/UK Time-Aligned
                </span>
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 text-emerald-950 font-semibold">
                  <span className="material-symbols-outlined text-emerald-600 text-[17px]">security</span>
                  Enterprise SOC2-Ready Architecture
                </span>
              </div>
              <span className="text-slate-400 font-mono text-[11px]">ISO &amp; SOC2 READY</span>
            </div>
          </motion.div>

          {/* RIGHT ASYMMETRIC INTERACTIVE TELEMETRY STACK (4 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: 26 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <InteractiveDeviceMockup />
          </motion.div>
        </div>

        {/* Continuous Tech Constellation Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-10 ticker-wrap"
        >
          <div className="flex gap-4 animate-ticker whitespace-nowrap w-max">
            {[...STACK_TICKER, ...STACK_TICKER].map((tech, idx) => (
              <div key={idx} className="tech-badge text-slate-800 shadow-sm flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-sunset" />
                {tech}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
