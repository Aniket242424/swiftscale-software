import React from 'react';
import QraftPricingSection from './QraftPricingSection';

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

        <QraftPricingSection theme="light" />
      </div>
    </section>
  );
}
