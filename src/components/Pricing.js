import React from 'react';
import { QRAFT_PRICING } from '../data/swiftscaleData';

export default function Pricing() {
  return (
    <section id="pricing" className="max-w-7xl mx-auto px-4 py-4">
      <div className="rounded-[28px] bg-white p-6 sm:p-8 border border-white shadow-clay space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-sunset bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
              QraftAI Plans
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-2">
              Simple Pricing. Pay Per Step.
            </h2>
          </div>
          <div className="text-xs font-mono font-semibold text-slate-500 bg-[#F4F1FE] px-3.5 py-1.5 rounded-full border border-violet-100 w-fit">
            No credit card to start · Cancel anytime
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {QRAFT_PRICING.map((plan) => {
            const isDark = plan.variant === 'dark';
            const isBlue = plan.variant === 'blue';

            if (isDark) {
              return (
                <div
                  key={plan.name}
                  className="p-6 rounded-[24px] bg-[#0E111B] text-white flex flex-col justify-between relative shadow-tactile border border-brand-sunset/40"
                >
                  <span className="absolute -top-3 right-5 px-3 py-0.5 rounded-full bg-brand-sunset text-white font-mono text-[10px] font-bold shadow">
                    MOST POPULAR
                  </span>
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-brand-peach uppercase">{plan.name}</span>
                      <span className="font-mono text-[10px] text-white/55">{plan.steps}</span>
                    </div>
                    <div className="my-2.5 flex items-baseline gap-1">
                      <span className="text-4xl font-black text-white">{plan.price}</span>
                      {plan.unit && <span className="text-xs text-white/55">{plan.unit}</span>}
                    </div>
                    <p className="text-xs text-white/75 mb-4">{plan.subtitle}</p>
                    <ul className="space-y-2 text-xs text-white/90 font-medium">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-[15px] text-brand-sunset">check_circle</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={plan.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 w-full py-2.5 text-center rounded-full bg-brand-sunset text-white font-mono text-xs font-bold shadow-tactile-sunset hover:brightness-110 transition-all"
                  >
                    {plan.cta}
                  </a>
                </div>
              );
            }

            return (
              <div
                key={plan.name}
                className="p-6 rounded-[24px] bg-[#FAF8FF] border border-violet-100 flex flex-col justify-between hover:border-violet-300 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-xs font-bold uppercase ${isBlue ? 'text-brand-blue' : 'text-slate-500'}`}>
                      {plan.name}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">{plan.steps}</span>
                  </div>
                  <div className="my-2.5 flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-slate-900">{plan.price}</span>
                    {plan.unit && <span className="text-xs text-slate-500">{plan.unit}</span>}
                  </div>
                  <p className="text-xs text-slate-600 mb-4">{plan.subtitle}</p>
                  <ul className="space-y-2 text-xs text-slate-700 font-medium">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <span className={`material-symbols-outlined text-[15px] ${isBlue ? 'text-brand-blue' : 'text-brand-sunset'}`}>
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
                  className={`mt-6 w-full py-2.5 text-center rounded-full font-mono text-xs font-bold shadow-sm transition-colors ${
                    isBlue
                      ? 'bg-brand-blue text-white hover:bg-blue-600'
                      : 'bg-white text-slate-900 hover:bg-slate-50 border border-slate-200'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
