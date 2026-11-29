import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import QraftVideoShowcase from './QraftVideoShowcase';
import ProjectBriefDrawer from './ProjectBriefDrawer';
import { SpotlightCard } from './MotionPrimitives';
import { COMPANY, QRAFT_CAPABILITIES, SHIPPED_PORTFOLIO } from '../data/swiftscaleData';

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);
  const homeProjects = SHIPPED_PORTFOLIO.filter((proj) => proj.homeSpan);

  return (
    <div id="products" className="max-w-7xl mx-auto px-4 space-y-8 py-4">
      {/* FLAGSHIP PRODUCT: QRAFTAI SPOTLIGHT */}
      <section className="space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-br from-[#0D0F18] via-[#151829] to-[#1E1736] rounded-[30px] p-5 sm:p-8 text-white border border-white/15 shadow-clay-dark relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative z-10">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-brand-peach font-mono text-[11px] font-bold border border-white/10">
                <span>Flagship Product · qa.swiftscalesoftware.com</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-[1.15]">
                QraftAI — Stop Writing Tests. Hire an AI Agent.{' '}
                <span className="text-brand-amber font-newsreader italic font-normal">Ship 10x Faster.</span>
              </h2>

              <p className="text-sm text-white/80 leading-relaxed">
                Assign a dedicated AI agent to your product. It learns your workflows from your app and Jira tickets, generates resilient tests, and executes them live across every major browser and mobile device.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={COMPANY.qraftUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shadow-tactile-sunset inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-sunset hover:bg-[#EE4E0E] text-white text-sm font-bold transition-all"
                >
                  <span>Try QraftAI Live</span>
                  <span className="material-symbols-outlined text-[17px]">arrow_forward</span>
                </a>
                <a
                  href={COMPANY.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-bold border border-white/20 transition-colors"
                >
                  <span>Book Demo</span>
                  <span className="material-symbols-outlined text-[17px]">event</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <QraftVideoShowcase />
            </div>
          </div>
        </motion.div>

        {/* 3 Capabilities */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {QRAFT_CAPABILITIES.map((cap) => (
            <div
              key={cap.title}
              className="p-6 rounded-[24px] bg-white border border-white shadow-clay flex flex-col justify-between hover:-translate-y-1 transition-transform"
            >
              <div>
                <div className={`w-11 h-11 rounded-xl ${cap.iconBg} flex items-center justify-center mb-4`}>
                  <span className="material-symbols-outlined text-[24px]">{cap.icon}</span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-950 mb-1.5">{cap.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{cap.desc}</p>
              </div>
              <div className={`mt-4 pt-3 border-t border-slate-100 font-mono text-[11px] font-bold uppercase ${cap.accentColor}`}>
                {cap.tags}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SHIPPED PRODUCTS & CLIENT WORK */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-blue bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Built &amp; Shipped
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-2">
              In-House Products &amp; Production Work
            </h2>
          </div>
          <Link to="/products" className="text-xs font-mono font-bold text-brand-blue hover:underline">
            Explore Full Portfolio →
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {homeProjects.map((proj, idx) => {
            const isDark = proj.homeDark;
            const hasCta = Boolean(proj.ctaHref);
            const openBrief = () => !hasCta && setSelectedProject(proj);

            const cardContent = (
              <>
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`font-mono text-xs font-bold ${
                        isDark ? 'text-brand-peach' : proj.featured ? 'text-brand-sunset' : 'text-brand-blue'
                      }`}
                    >
                      {proj.shortName || proj.eyebrow}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                        isDark
                          ? 'bg-blue-500/20 text-brand-peach'
                          : proj.featured
                          ? 'bg-orange-100 text-brand-sunset'
                          : 'bg-[#F3F0FE] text-brand-blue'
                      }`}
                    >
                      {proj.featured ? 'FLAGSHIP SAAS' : proj.badge}
                    </span>
                  </div>

                  {hasCta ? (
                    <a
                      href={proj.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xl sm:text-2xl font-extrabold text-slate-950 group-hover:text-brand-sunset transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>{proj.title}</span>
                      <span className="material-symbols-outlined text-[18px] opacity-60">arrow_outward</span>
                    </a>
                  ) : (
                    <h3
                      className={`text-lg sm:text-xl font-extrabold transition-colors ${
                        isDark
                          ? 'text-white group-hover:text-brand-peach'
                          : 'text-slate-950 group-hover:text-brand-blue'
                      }`}
                    >
                      {proj.title}
                    </h3>
                  )}

                  <p
                    className={`text-xs sm:text-sm mt-2 leading-relaxed ${
                      isDark ? 'text-white/75' : 'text-slate-600'
                    }`}
                  >
                    {proj.summary}
                  </p>
                </div>

                <div
                  className={`relative z-10 mt-5 pt-3 border-t flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] ${
                    isDark ? 'border-white/10' : 'border-slate-100'
                  }`}
                >
                  <div className="flex flex-wrap gap-1.5">
                    {proj.stack.map((chip) => (
                      <span
                        key={chip}
                        className={`px-2.5 py-1 rounded-lg font-semibold ${
                          isDark ? 'bg-white/10 text-white/85' : 'bg-[#F3F0FE] text-slate-700'
                        }`}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                  {hasCta ? (
                    <a
                      href={proj.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-sunset font-bold hover:underline flex-shrink-0"
                    >
                      {proj.ctaLabel} →
                    </a>
                  ) : (
                    <span
                      className={`inline-flex items-center gap-1 font-bold flex-shrink-0 transition-transform group-hover:translate-x-0.5 ${
                        isDark ? 'text-brand-amber' : 'text-brand-blue'
                      }`}
                    >
                      <span>Architecture</span>
                      <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                    </span>
                  )}
                </div>
              </>
            );

            return (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.04, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={proj.homeSpan}
              >
                {isDark ? (
                  <SpotlightCard
                    role="button"
                    tabIndex={0}
                    onClick={openBrief}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), openBrief())}
                    className="h-full rounded-[26px] p-6 bg-[#10131F] text-white border border-white/10 shadow-tactile flex flex-col justify-between group cursor-pointer hover:-translate-y-1 transition-transform"
                  >
                    {cardContent}
                  </SpotlightCard>
                ) : (
                  <div
                    role={!hasCta ? 'button' : undefined}
                    tabIndex={!hasCta ? 0 : undefined}
                    onClick={openBrief}
                    onKeyDown={!hasCta ? (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), openBrief()) : undefined}
                    className={`h-full rounded-[26px] p-6 bg-white border border-white shadow-clay flex flex-col justify-between group transition-transform ${
                      !hasCta ? 'cursor-pointer hover:-translate-y-1 hover:shadow-xl' : ''
                    }`}
                  >
                    {cardContent}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>

      <ProjectBriefDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
