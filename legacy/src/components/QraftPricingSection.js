import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { QRAFT_PRICING } from '../data/swiftscaleData';
import { SpotlightCard } from './MotionPrimitives';

const VOLUME_TIERS = [
  { id: 'Starter', label: '200 steps' },
  { id: 'Growth', label: '700 steps' },
  { id: 'Pro', label: '2,000 steps' },
  { id: 'Enterprise', label: '5,000+ steps' },
];

/**
 * Shared interactive QraftAI pricing section supporting Monthly/Annual toggle and step-volume highlighting.
 * Reused on both the Home section and the /products page to avoid duplicating pricing logic.
 */
export default function QraftPricingSection({ theme = 'light' }) {
  const [annual, setAnnual] = useState(false);
  const [selectedVolume, setSelectedVolume] = useState('Pro');
  const isDarkTheme = theme === 'dark';

  const formatPlanPrice = (plan) => {
    if (!annual || !plan.price.startsWith('$')) return plan.price;
    const numeric = Number(plan.price.replace('$', ''));
    if (Number.isNaN(numeric)) return plan.price;
    return `$${Math.round(numeric * 0.8)}`;
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar: Volume Recommender + Billing Toggle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`font-mono text-[11px] font-bold uppercase mr-1 ${
              isDarkTheme ? 'text-[#e2bfb0]' : 'text-slate-500'
            }`}
          >
            Monthly Volume:
          </span>
          {VOLUME_TIERS.map((vol) => {
            const active = selectedVolume === vol.id;
            return (
              <button
                key={vol.id}
                type="button"
                onClick={() => setSelectedVolume(vol.id)}
                className={`relative px-3 py-1 rounded-full font-mono text-[11px] font-bold transition-colors ${
                  active
                    ? 'text-white'
                    : isDarkTheme
                    ? 'bg-[#292a2d] text-[#e2bfb0] hover:text-white'
                    : 'bg-[#F4F1FE] text-slate-600 hover:text-slate-950'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`volume-pill-${theme}`}
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-brand-blue"
                  />
                )}
                <span className="relative z-10">{vol.label}</span>
              </button>
            );
          })}
        </div>

        {/* Billing Cadence Toggle */}
        <div
          className={`inline-flex items-center gap-1 p-1 rounded-full border w-fit font-mono text-[11px] font-bold ${
            isDarkTheme
              ? 'bg-[#1f1f23] border-white/10 text-[#e2bfb0]'
              : 'bg-[#F4F1FE] border-violet-100 text-slate-600'
          }`}
        >
          <button
            type="button"
            onClick={() => setAnnual(false)}
            className={`px-3 py-1 rounded-full transition-colors ${
              !annual
                ? isDarkTheme
                  ? 'bg-[#ff6b00] text-white'
                  : 'bg-white text-slate-950 shadow-sm'
                : ''
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            className={`px-3 py-1 rounded-full transition-colors flex items-center gap-1.5 ${
              annual
                ? isDarkTheme
                  ? 'bg-[#ff6b00] text-white'
                  : 'bg-white text-slate-950 shadow-sm'
                : ''
            }`}
          >
            <span>Annual</span>
            <span className="px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-500 text-[9px]">
              -20%
            </span>
          </button>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        {QRAFT_PRICING.map((plan) => {
          const isProCard = plan.variant === 'dark' || plan.popular;
          const isBlue = plan.variant === 'blue';
          const isRecommended = selectedVolume === plan.name;
          const displayedPrice = formatPlanPrice(plan);

          if (isProCard || isDarkTheme) {
            return (
              <SpotlightCard
                key={plan.name}
                glowColor={isProCard ? 'rgba(255, 94, 30, 0.22)' : 'rgba(99, 102, 241, 0.16)'}
                className={`p-6 rounded-[24px] flex flex-col justify-between relative transition-all duration-300 ${
                  isProCard
                    ? 'bg-[#0E111B] text-white shadow-tactile border border-brand-sunset/50'
                    : 'bg-[#1f1f23] text-white border border-white/10'
                } ${isRecommended ? 'ring-2 ring-brand-sunset -translate-y-1' : ''}`}
              >
                {plan.popular && (
                  <span className="relative z-10 w-fit mb-2 px-3 py-0.5 rounded-full bg-brand-sunset text-white font-mono text-[10px] font-bold shadow">
                    MOST POPULAR
                  </span>
                )}
                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-brand-peach uppercase">
                      {plan.name}
                    </span>
                    <span className="font-mono text-[10px] text-white/60">{plan.steps}</span>
                  </div>
                  <div className="my-2.5 flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-black text-white">{displayedPrice}</span>
                    {plan.unit && <span className="text-xs text-white/55">{plan.unit}</span>}
                  </div>
                  <p className="text-xs text-white/75 mb-4">{plan.subtitle}</p>
                  <ul className="space-y-2 text-xs text-white/90 font-medium">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[15px] text-brand-sunset">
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
                  className={`relative z-10 mt-6 w-full py-2.5 text-center rounded-full font-mono text-xs font-bold transition-all ${
                    isProCard || isRecommended
                      ? 'bg-brand-sunset text-white shadow-tactile-sunset hover:brightness-110'
                      : 'bg-[#343538] text-white hover:bg-[#0057fb]'
                  }`}
                >
                  {plan.cta}
                </a>
              </SpotlightCard>
            );
          }

          return (
            <div
              key={plan.name}
              className={`p-6 rounded-[24px] bg-[#FAF8FF] border flex flex-col justify-between transition-all duration-300 ${
                isRecommended
                  ? 'border-brand-sunset ring-2 ring-brand-sunset/70 shadow-tactile -translate-y-1'
                  : 'border-violet-100 hover:border-violet-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-xs font-bold uppercase ${
                      isBlue ? 'text-brand-blue' : 'text-slate-500'
                    }`}
                  >
                    {plan.name}
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">{plan.steps}</span>
                </div>
                <div className="my-2.5 flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-slate-900">{displayedPrice}</span>
                  {plan.unit && <span className="text-xs text-slate-500">{plan.unit}</span>}
                </div>
                <p className="text-xs text-slate-600 mb-4">{plan.subtitle}</p>
                <ul className="space-y-2 text-xs text-slate-700 font-medium">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <span
                        className={`material-symbols-outlined text-[15px] ${
                          isBlue ? 'text-brand-blue' : 'text-brand-sunset'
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
                className={`mt-6 w-full py-2.5 text-center rounded-full font-mono text-xs font-bold shadow-sm transition-colors ${
                  isBlue || isRecommended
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
  );
}
