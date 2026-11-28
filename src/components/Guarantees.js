import React from 'react';
import { motion } from 'framer-motion';
import { MILESTONES, TESTIMONIALS } from '../data/swiftscaleData';

export default function Guarantees() {
  return (
    <div className="max-w-7xl mx-auto px-4 space-y-16 py-6">
      {/* SECTION 9 — MILESTONES & PROVEN IMPACT */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-sunset bg-orange-100 px-3 py-1 rounded-full border border-orange-200">
              Track Record
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-2">
              Milestones &amp; Proven Impact
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-sm font-medium">
            Quantifiable velocity delivered across international product organizations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {MILESTONES.map((m, i) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.45 }}
              className={`p-8 rounded-[36px] ${m.cardStyle} shadow-clay flex flex-col justify-between hover:-translate-y-1 transition-transform`}
            >
              <div>
                <div className={`font-mono text-xs font-bold mb-3 flex items-center justify-between ${m.titleColor}`}>
                  <span>{m.id}</span>
                  <span className={`w-2 h-2 rounded-full ${m.dotColor}`} />
                </div>
                <h3 className="text-xl font-extrabold text-slate-950 mb-2">{m.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{m.desc}</p>
              </div>
              <div className={`mt-8 pt-3 border-t font-mono text-[11px] font-semibold ${m.footerStyle}`}>
                {m.footer}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 10 — CLIENT TESTIMONIALS */}
      <section className="space-y-6">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-sunset bg-orange-100 px-3.5 py-1 rounded-full border border-orange-200">
            Transatlantic Endorsements
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950">
            High Conviction from Engineering Leaders
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.09, duration: 0.5 }}
              className={`p-8 md:p-9 rounded-[38px] flex flex-col justify-between ${
                t.dark
                  ? 'bg-[#0E111B] text-white border border-white/10 shadow-tactile md:-translate-y-2'
                  : 'bg-white border border-white shadow-clay'
              }`}
            >
              <div>
                <div className="flex text-brand-amber mb-5 gap-1">
                  {[...Array(5)].map((_, s) => (
                    <span key={s} className="material-symbols-outlined text-[20px]">
                      star
                    </span>
                  ))}
                </div>
                <p
                  className={`text-base leading-relaxed font-newsreader italic ${
                    t.dark ? 'text-white/90' : 'text-slate-800'
                  }`}
                >
                  {t.quote}
                </p>
              </div>

              <div
                className={`mt-8 pt-4 border-t flex items-center gap-3.5 ${
                  t.dark ? 'border-white/10' : 'border-slate-100'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl font-extrabold text-sm flex items-center justify-center border ${t.avatarClass}`}
                >
                  {t.initials}
                </div>
                <div>
                  <div className={`text-sm font-extrabold ${t.dark ? 'text-white' : 'text-slate-950'}`}>
                    {t.name}
                  </div>
                  <div className={`font-mono text-[11px] ${t.dark ? 'text-white/60' : 'text-slate-500'}`}>
                    {t.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
