import React from 'react';
import { motion } from 'framer-motion';
import { QRAFT_PRICING } from '../data/swiftscaleData';

export default function Pricing() {
  return (
    <section id="pricing" className="max-w-7xl mx-auto px-4 py-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="rounded-[40px] bg-white p-8 md:p-12 border border-white shadow-clay space-y-8"
      >
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-100 pb-6">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-sunset bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
              Self-Serve &amp; Enterprise
            </span>
            <h2 className="text-3xl font-extrabold text-slate-950 mt-2">
              Transparent Plans for Every Product Stage
            </h2>
          </div>
          <div className="text-xs font-mono font-bold text-slate-500 bg-[#F4F1FE] px-4 py-2 rounded-full border border-violet-100 w-fit">
            No credit card to start · Cancel anytime · 14-day money-back guarantee
          </div>
        </div>

        {/* 4 Asymmetric Pricing Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 items-stretch">
          {QRAFT_PRICING.map((plan, idx) => {
            const isDark = plan.variant === 'dark';
            const isBlue = plan.variant === 'blue';

            if (isDark) {
              return (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.5 }}
                  whileHover={{ y: -6 }}
                  className="lg:col-span-3 p-8 rounded-[36px] bg-[#0E111B] text-white flex flex-col justify-between relative shadow-tactile border border-brand-sunset/40 lg:-translate-y-2"
                >
                  <span className="absolute -top-3.5 right-6 px-3.5 py-1 rounded-full bg-brand-sunset text-white font-mono text-[10px] font-extrabold shadow-md">
                    MOST POPULAR
                  </span>
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="font-mono text-xs font-bold text-brand-peach uppercase">{plan.name}</div>
                      <span className="font-mono text-[10px] text-white/50">{plan.steps}</span>
                    </div>
                    <div className="my-3 flex items-baseline gap-1">
                      <span className="text-5xl font-black text-white">{plan.price}</span>
                      {plan.unit && <span className="text-xs font-medium text-white/50">{plan.unit}</span>}
                    </div>
                    <p className="text-xs text-white/70 mb-6">{plan.subtitle}</p>
                    <ul className="space-y-3 text-xs text-white/90 font-medium">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-[16px] text-brand-sunset">check_circle</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={plan.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 w-full py-3.5 text-center rounded-full bg-brand-sunset text-white font-mono text-xs font-bold shadow-tactile-sunset hover:brightness-110 transition-all"
                  >
                    {plan.cta}
                  </a>
                </motion.div>
              );
            }

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="lg:col-span-3 p-7 rounded-[32px] bg-[#FAF8FF] border border-violet-100 flex flex-col justify-between hover:border-violet-300 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={`font-mono text-xs font-bold uppercase ${
                        isBlue ? 'text-brand-blue' : 'text-slate-500'
                      }`}
                    >
                      {plan.name}
                    </div>
                    <span className="font-mono text-[10px] text-slate-400">{plan.steps}</span>
                  </div>
                  <div className="my-3 flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-slate-900">{plan.price}</span>
                    {plan.unit && <span className="text-xs font-medium text-slate-500">{plan.unit}</span>}
                  </div>
                  <p className="text-xs text-slate-600 mb-6">{plan.subtitle}</p>
                  <ul className="space-y-3 text-xs text-slate-700 font-medium">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <span
                          className={`material-symbols-outlined text-[16px] ${
                            isBlue
                              ? 'text-brand-blue'
                              : plan.name === 'Enterprise'
                              ? 'text-violet-600'
                              : 'text-brand-sunset'
                          }`}
                        >
                          check_circle
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={plan.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 w-full py-3 text-center rounded-full font-mono text-xs font-bold shadow-sm transition-colors ${
                    isBlue
                      ? 'bg-brand-blue text-white hover:bg-blue-600'
                      : 'bg-white text-slate-900 hover:bg-slate-50 border border-slate-200'
                  }`}
                >
                  {plan.cta}
                </a>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
