import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { TECH_CONSTELLATION } from '../data/swiftscaleData';

export default function Features() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', ...TECH_CONSTELLATION.map((c) => c.title.split(' ')[0])];

  return (
    <div id="services" className="max-w-7xl mx-auto px-4 space-y-10 py-4">
      {/* CAPABILITIES */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-sunset bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
              Engineering Services
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-2">
              Full-Stack &amp; AI Capabilities
            </h2>
          </div>
          <Link to="/services" className="text-xs font-mono font-bold text-brand-blue hover:underline">
            View Full Service Details →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            ['Custom Web & Full-Stack', 'devices', 'bg-blue-100 text-brand-blue', 'text-brand-blue', 'React, Next.js, Node.js, Python & TypeScript web platforms built from architecture to deployment.'],
            ['Mobile Engineering & QA', 'smartphone', 'bg-orange-100 text-brand-sunset', 'text-brand-sunset', 'React Native & Flutter mobile apps paired with Appium / Detox real-device test automation.'],
            ['Test Automation & SDET', 'fact_check', 'bg-amber-100 text-amber-900', 'text-brand-sunset', 'Deterministic Playwright, Selenium & Cypress suites integrated directly into CI/CD pipelines.'],
            ['AI Agents & LLM Systems', 'psychology', 'bg-purple-100 text-violet-700', 'text-violet-700', 'Autonomous agents, RAG search pipelines, and AI test automation powered by Claude, GPT & Gemini.'],
            ['Cloud & DevOps Infra', 'cloud_sync', 'bg-cyan-100 text-cyan-800', 'text-cyan-800', 'AWS, GCP & Azure architecture with Terraform IaC, Docker, Kubernetes & cost optimization.'],
            ['Sales Funnels & CRM', 'hub', 'bg-pink-100 text-brand-coral', 'text-brand-coral', 'Landing pages, HubSpot / Zoho / Pipedrive workflows, GA4 analytics & lead capture automation.'],
          ].map(([title, icon, iconCls, linkCls, desc]) => (
            <div
              key={title}
              className="p-6 rounded-[24px] bg-white border border-white shadow-clay flex flex-col justify-between group hover:-translate-y-0.5 transition-transform"
            >
              <div>
                <div className={`w-11 h-11 rounded-xl ${iconCls} flex items-center justify-center mb-4`}>
                  <span className="material-symbols-outlined text-[24px]">{icon}</span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-950 mb-1.5">{title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
              <Link to="/services" className={`mt-4 pt-3 border-t border-slate-100 font-mono text-xs font-bold inline-flex items-center gap-1 ${linkCls}`}>
                <span>Explore</span>
                <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* TECH STACK MATRIX */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-sunset bg-orange-100 px-3 py-1 rounded-full border border-orange-200">
              Tech Stack
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-2">
              Every Stack We Work In
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-3.5 py-1 rounded-full text-xs font-mono font-bold transition-colors ${
                    active ? 'text-white' : 'bg-white/80 text-slate-600 hover:bg-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="stack-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#0E111B]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TECH_CONSTELLATION.map((group) => {
            const isDimmed =
              selectedCategory !== 'All' &&
              !group.title.toLowerCase().startsWith(selectedCategory.toLowerCase());

            return (
              <motion.div
                key={group.title}
                animate={{ opacity: isDimmed ? 0.45 : 1 }}
                transition={{ duration: 0.2 }}
                className={`p-5 sm:p-6 rounded-[24px] shadow-clay space-y-3 ${
                  group.highlight ? 'bg-[#FAF7FF] border-2 border-brand-sunset/35' : 'bg-white border border-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`w-9 h-9 rounded-xl ${group.iconBg} flex items-center justify-center`}>
                    <span className="material-symbols-outlined text-[20px]">{group.icon}</span>
                  </div>
                  <h4 className="font-extrabold text-base text-slate-950">{group.title}</h4>
                </div>
                <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                  {group.chips.map((chip) => (
                    <span
                      key={chip}
                      className={
                        chip === 'QraftAI'
                          ? 'px-3 py-1 rounded-full bg-brand-sunset text-white font-bold shadow-sm'
                          : 'px-3 py-1 rounded-full bg-[#F3F0FE] text-slate-800 font-semibold border border-violet-100'
                      }
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
