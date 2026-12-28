import React from 'react';
import { motion } from 'framer-motion';
import { AcrylicResinSculpture } from './ArtisticVisuals';
import { CountUpMetric } from './MotionPrimitives';
import { DOMAIN_PROOFS } from '../data/swiftscaleData';

export default function Services() {
  return (
    <div className="max-w-7xl mx-auto px-4 space-y-8 py-4">
      {/* CORE HIGHLIGHTS BENTO */}
      <section className="space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="md:col-span-4 bg-[#0F121C] text-white rounded-[28px] p-6 border border-white/10 shadow-tactile relative overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-brand-sunset/25 rounded-full blur-2xl pointer-events-none" />
            <div>
              <span className="text-[10px] font-mono font-bold text-brand-peach uppercase tracking-widest">
                QraftAI Advantage
              </span>
              <div className="text-5xl lg:text-6xl font-black text-brand-amber tracking-tighter my-2">
                <CountUpMetric end={10} suffix="x" />
              </div>
              <h3 className="text-base font-bold text-white">
                Faster QA Shipping Cycles Without Manual Test Scripts
              </h3>
            </div>
            <p className="text-xs text-white/60 font-mono mt-4 pt-3 border-t border-white/10">
              Web browsers + iOS/Android test execution driven by an AI agent.
            </p>
          </motion.div>

          <div className="md:col-span-8 grid grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              ['Leadership', { count: 8, suffix: '+ Yrs' }, 'Enterprise SDET & platform automation experience', 'text-brand-sunset'],
              ['Markets', 'US · UK · IN', 'Direct delivery across EST, PST, GMT & IST', 'text-brand-blue'],
              ['Platforms', 'Web & Mobile', 'Chrome, Safari, Firefox, Edge, iOS & Android', 'text-brand-blue'],
              ['Ownership', '100% Senior', 'Direct collaboration with experienced builders', 'text-brand-sunset'],
            ].map(([tag, val, desc, color], idx) => (
              <motion.div
                key={tag}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.4 }}
                className="bg-white rounded-[22px] p-4 sm:p-5 border border-white shadow-clay flex flex-col justify-between"
              >
                <span className={`text-[10px] font-mono font-bold uppercase ${color}`}>{tag}</span>
                <div className="my-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {typeof val === 'object' ? <CountUpMetric end={val.count} suffix={val.suffix} /> : val}
                </div>
                <p className="text-xs text-slate-600">{desc}</p>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="col-span-2 bg-[#FFECE1] rounded-[22px] p-4 sm:p-5 border border-[#FFD2B8] flex items-center justify-between gap-4"
            >
              <div>
                <span className="text-[10px] font-mono font-bold text-brand-sunset uppercase">Full Stack Breadth</span>
                <div className="text-2xl sm:text-3xl font-extrabold text-brand-sunset tracking-tight my-1">
                  End-to-End Delivery
                </div>
                <p className="text-xs text-slate-700 font-medium">
                  Product engineering, test automation, cloud DevOps, and CRM workflows under one team.
                </p>
              </div>
              <div className="hidden sm:flex w-11 h-11 rounded-2xl bg-white/80 items-center justify-center text-brand-sunset shrink-0">
                <span className="material-symbols-outlined text-2xl">layers</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Capabilities Strip */}
        <div className="bg-white/85 backdrop-blur-md rounded-2xl px-4 py-3 border border-white shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="w-2 h-2 rounded-full bg-brand-sunset" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700">Focus Areas:</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {DOMAIN_PROOFS.map((domain) => (
              <span
                key={domain}
                className="px-3 py-1 rounded-full bg-[#EFEBFD] text-slate-800 font-semibold text-xs border border-violet-100"
              >
                {domain}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 bg-[#0F121C] text-white rounded-[30px] p-6 sm:p-7 border border-white/10 shadow-tactile flex flex-col justify-between relative overflow-hidden grid-paper"
        >
          <div className="space-y-3 relative z-10">
            <span className="inline-block text-brand-peach font-mono text-[11px] font-bold uppercase tracking-wider bg-white/10 px-3 py-1 rounded-full border border-white/15">
              Product-First Studio
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
              Not Just an Agency.
              <br />
              <span className="text-brand-amber font-newsreader italic font-normal">Product Builders</span> at Heart.
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Founded in 2025 in Pune, India, SwiftScale builds its own AI products—from QraftAI to multi-agent RAG suites and DevSecOps extensions—while partnering directly with US, UK, and global teams on high-reliability software builds.
            </p>
          </div>
          <div className="mt-5">
            <AcrylicResinSculpture />
          </div>
        </motion.div>

        <div className="lg:col-span-7 flex flex-col justify-between gap-3">
          {[
            [
              '01',
              'Product-Grade Engineering',
              'We ship code with the same discipline we rely on for QraftAI—clean architecture, automated tests, and maintainable cloud infrastructure.',
              'bg-white border-white',
              'bg-amber-100 text-amber-900',
            ],
            [
              '02',
              'Every Modern Stack Supported',
              'React, Next.js, Node.js, Python, Java, C#, Go, AWS, GCP, Azure, Playwright, Selenium, and AI/LLM workflows built cleanly under one roof.',
              'bg-[#F4F1FE] border-violet-200',
              'bg-violet-200 text-brand-blue',
            ],
            [
              '03',
              'Direct US & UK Collaboration',
              'Direct Slack channels, clean async updates, and reliable standup overlap across EST, PST, GMT, and IST—working directly with Soubhik & Omkar.',
              'bg-[#141724] text-white border-white/10',
              'bg-white/10 text-brand-peach',
            ],
          ].map(([num, title, desc, cardCls, numCls]) => (
            <div
              key={num}
              className={`p-5 sm:p-6 rounded-[24px] border shadow-clay flex items-start gap-4 flex-1 ${cardCls}`}
            >
              <div className={`w-11 h-11 rounded-xl flex-shrink-0 flex items-center justify-center font-extrabold text-lg ${numCls}`}>
                {num}
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-extrabold">{title}</h3>
                <p className={`text-xs sm:text-sm leading-relaxed ${num === '03' ? 'text-white/75' : 'text-slate-600'}`}>
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
