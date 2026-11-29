import React from 'react';
import { motion } from 'framer-motion';
import { MILESTONES, ENGINEERING_PROMISES } from '../data/swiftscaleData';
import { SpotlightCard } from './MotionPrimitives';

export default function Guarantees() {
  return (
    <div className="max-w-7xl mx-auto px-4 space-y-10 py-4">
      {/* TRACK RECORD / MILESTONES */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-sunset bg-orange-100 px-3 py-1 rounded-full border border-orange-200">
              Achievements
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-2">
              Milestones &amp; Track Record
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-sm">
            Real products, open-source heritage, and US/UK client engagements built from our Pune HQ.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MILESTONES.map((m, idx) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: idx * 0.04, duration: 0.35 }}
              className={`p-6 rounded-[24px] ${m.cardStyle} shadow-clay flex flex-col justify-between hover:-translate-y-0.5 transition-transform`}
            >
              <div>
                <div className={`font-mono text-xs font-bold mb-2 flex items-center justify-between ${m.titleColor}`}>
                  <span>{m.tag}</span>
                  <span className={`w-2 h-2 rounded-full ${m.dotColor}`} />
                </div>
                <h3 className="text-lg font-extrabold text-slate-950 mb-1.5">{m.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{m.desc}</p>
              </div>
              <div className={`mt-5 pt-3 border-t font-mono text-[11px] font-semibold ${m.footerStyle}`}>
                {m.footer}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WHY US & UK TEAMS WORK WITH SWIFTSCALE */}
      <section className="space-y-4">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-blue bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
            How We Work
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-2">
            Why Global Engineering Teams Partner With Us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          {ENGINEERING_PROMISES.map((p, idx) => {
            const inner = (
              <>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`font-mono text-[11px] font-bold uppercase ${p.dark ? 'text-brand-amber' : 'text-brand-sunset'}`}>
                      {p.badge}
                    </span>
                    <span className={`material-symbols-outlined text-[20px] ${p.dark ? 'text-brand-periwinkle' : 'text-brand-blue'}`}>
                      {p.icon}
                    </span>
                  </div>
                  <h3 className={`text-xl font-extrabold mb-2 ${p.dark ? 'text-white' : 'text-slate-950'}`}>
                    {p.title}
                  </h3>
                  <p className={`text-xs sm:text-sm leading-relaxed ${p.dark ? 'text-white/75' : 'text-slate-600'}`}>
                    {p.body}
                  </p>
                </div>

                <div className={`relative z-10 mt-5 pt-3 border-t font-mono text-xs font-semibold ${p.dark ? 'border-white/10 text-brand-peach' : 'border-slate-100 text-slate-500'}`}>
                  {p.footer}
                </div>
              </>
            );

            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.05, duration: 0.4 }}
              >
                {p.dark ? (
                  <SpotlightCard className="h-full p-6 sm:p-7 rounded-[26px] flex flex-col justify-between bg-[#0E111B] text-white border border-white/10 shadow-tactile">
                    {inner}
                  </SpotlightCard>
                ) : (
                  <div className="h-full p-6 sm:p-7 rounded-[26px] flex flex-col justify-between bg-white border border-white shadow-clay">
                    {inner}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
