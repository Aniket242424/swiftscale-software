import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { TECH_CONSTELLATION } from '../data/swiftscaleData';

export default function Features() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', ...TECH_CONSTELLATION.map((c) => c.title.split(' ')[0])];

  return (
    <div id="services" className="max-w-7xl mx-auto px-4 space-y-16 py-6">
      {/* SECTION 7 — SERVICES: ASYMMETRICAL SPOTLIGHT & PODS */}
      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-sunset bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            Our Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Every Stack. Every Layer. From Idea to Production.
          </h2>
          <p className="text-base text-slate-600 font-medium">
            Whether you need an embedded senior engineering pod or a turnkey product build, we bring senior architectural leadership and execution rigor across your entire stack.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 items-stretch">
          {/* Spotlight Service 01 (6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 p-8 md:p-10 rounded-[38px] bg-white border border-white shadow-clay flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-colors shadow-sm">
                  <span className="material-symbols-outlined text-[30px]">devices</span>
                </div>
                <span className="font-mono text-xs font-bold text-slate-400">SERVICE // 01</span>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-950 mb-3">
                Custom Web &amp; Full-Stack Development
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Modern, responsive, and performance-tuned web applications built with React, Next.js, Vue, Angular, Node.js, and TypeScript. Optimized for sub-second core web vitals and international scale.
              </p>
            </div>
            <Link
              to="/services"
              className="mt-8 pt-4 border-t border-slate-100 font-mono text-xs text-brand-blue font-bold inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform w-fit"
            >
              <span>Learn more</span>
              <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
            </Link>
          </motion.div>

          {/* Service 02 (6 cols - Lavender Tint) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06 }}
            className="lg:col-span-6 p-8 md:p-10 rounded-[38px] bg-[#FAF8FF] border-2 border-violet-200/80 shadow-clay flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-16 h-16 rounded-2xl bg-orange-100 flex items-center justify-center text-brand-sunset group-hover:bg-brand-sunset group-hover:text-white transition-colors shadow-sm">
                  <span className="material-symbols-outlined text-[30px]">smartphone</span>
                </div>
                <span className="font-mono text-xs font-bold text-slate-400">SERVICE // 02</span>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-950 mb-3">
                Mobile App Engineering (iOS &amp; Android)
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                High-performance native and cross-platform mobile apps using React Native, Flutter, Swift, and Kotlin. Offline-first architectures, background sync, biometrics, and Appium device-farm automation.
              </p>
            </div>
            <Link
              to="/services"
              className="mt-8 pt-4 border-t border-slate-200 font-mono text-xs text-brand-sunset font-bold inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform w-fit"
            >
              <span>Learn more</span>
              <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
            </Link>
          </motion.div>

          {/* Service 03 (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-4 p-8 rounded-[36px] bg-white border border-white shadow-clay flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center text-violet-700 group-hover:bg-violet-600 group-hover:text-white transition-colors shadow-sm">
                  <span className="material-symbols-outlined text-[26px]">psychology</span>
                </div>
                <span className="font-mono text-xs font-bold text-slate-400">03</span>
              </div>
              <h3 className="text-xl font-bold text-slate-950 mb-2">AI Agents, LLMs &amp; Automation</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Applied intelligence: Multi-agent systems, RAG pipelines, vector databases, autonomous workflow bots, and custom model evaluations with strict enterprise guardrails.
              </p>
            </div>
            <Link
              to="/services"
              className="mt-6 pt-3 border-t border-slate-100 font-mono text-xs text-violet-600 font-bold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform w-fit"
            >
              <span>Learn more</span>
              <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
            </Link>
          </motion.div>

          {/* Service 04 (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="lg:col-span-4 p-8 rounded-[36px] bg-white border border-white shadow-clay flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-900 group-hover:bg-brand-amber group-hover:text-white transition-colors shadow-sm">
                  <span className="material-symbols-outlined text-[26px]">fact_check</span>
                </div>
                <span className="font-mono text-xs font-bold text-slate-400">04</span>
              </div>
              <h3 className="text-xl font-bold text-slate-950 mb-2">Test Automation &amp; QA Engineering</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Battle-tested SDET leadership. Automated regression pipelines with Playwright, Cypress, and Selenium, coupled with QraftAI autonomous test agents for zero-human test maintenance.
              </p>
            </div>
            <Link
              to="/services"
              className="mt-6 pt-3 border-t border-slate-100 font-mono text-xs text-brand-sunset font-bold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform w-fit"
            >
              <span>Learn more</span>
              <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
            </Link>
          </motion.div>

          {/* Stacked Services 05 & 06 (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="p-6 rounded-[28px] bg-white border border-white shadow-clay flex flex-col justify-between group flex-1">
              <div className="flex items-center justify-between mb-3">
                <div className="w-11 h-11 rounded-xl bg-cyan-100 flex items-center justify-center text-cyan-800">
                  <span className="material-symbols-outlined text-[22px]">cloud_sync</span>
                </div>
                <span className="font-mono text-xs font-bold text-slate-400">05</span>
              </div>
              <h3 className="text-base font-bold text-slate-950 mb-1">
                Cloud Architecture, DevOps &amp; FinOps
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                AWS, GCP, and Azure infrastructure with Terraform IaC, Docker, Kubernetes, zero-downtime blue/green CI/CD pipelines, and cloud spend optimization audits.
              </p>
              <Link to="/services" className="mt-3 font-mono text-xs text-cyan-800 font-bold inline-flex items-center gap-1 w-fit">
                <span>Learn more</span>
                <span className="material-symbols-outlined text-[13px]">arrow_forward</span>
              </Link>
            </div>

            <div className="p-6 rounded-[28px] bg-white border border-white shadow-clay flex flex-col justify-between group flex-1">
              <div className="flex items-center justify-between mb-3">
                <div className="w-11 h-11 rounded-xl bg-pink-100 flex items-center justify-center text-brand-coral">
                  <span className="material-symbols-outlined text-[22px]">hub</span>
                </div>
                <span className="font-mono text-xs font-bold text-slate-400">06</span>
              </div>
              <h3 className="text-base font-bold text-slate-950 mb-1">
                Sales Funnels, Growth &amp; CRM Engineering
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                High-converting marketing infrastructure, HubSpot, Zoho, and Pipedrive integrations, GA4/Looker analytics, and automated nurture pipelines.
              </p>
              <Link to="/services" className="mt-3 font-mono text-xs text-brand-coral font-bold inline-flex items-center gap-1 w-fit">
                <span>Learn more</span>
                <span className="material-symbols-outlined text-[13px]">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — ALL TECH STACKS WE WORK IN (CONSTELLATION MATRIX) */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-sunset bg-orange-100 px-3.5 py-1 rounded-full border border-orange-200">
              Technology Breadth
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
              Technology Agnostic. Deeply Opinionated on Quality.
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-sm">
            We select the optimal toolchain for your operational requirements, regulatory compliance, and team longevity.
          </p>
        </div>

        {/* Interactive Focus Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#0E111B] text-white shadow-sm'
                  : 'bg-white/80 text-slate-600 hover:bg-white border border-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TECH_CONSTELLATION.map((group) => {
            const isDimmed =
              selectedCategory !== 'All' && !group.title.toLowerCase().startsWith(selectedCategory.toLowerCase());

            return (
              <motion.div
                key={group.title}
                layout
                animate={{ opacity: isDimmed ? 0.42 : 1, scale: isDimmed ? 0.98 : 1 }}
                transition={{ duration: 0.25 }}
                className={`p-7 rounded-[32px] shadow-clay space-y-4 ${
                  group.highlight
                    ? 'bg-[#FAF7FF] border-2 border-brand-sunset/35'
                    : 'bg-white border border-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${group.iconBg} flex items-center justify-center`}>
                    <span className="material-symbols-outlined text-[22px]">{group.icon}</span>
                  </div>
                  <h4 className="font-extrabold text-lg text-slate-950">{group.title}</h4>
                </div>
                <div className="flex flex-wrap gap-2 font-mono text-xs">
                  {group.chips.map((chip) => {
                    const isQraft = chip === 'QraftAI';
                    return (
                      <span
                        key={chip}
                        className={
                          isQraft
                            ? 'px-3.5 py-1.5 rounded-full bg-brand-sunset text-white font-bold shadow-tactile-sunset'
                            : 'px-3.5 py-1.5 rounded-full bg-[#F3F0FE] text-slate-800 font-semibold border border-violet-100'
                        }
                      >
                        {chip}
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
