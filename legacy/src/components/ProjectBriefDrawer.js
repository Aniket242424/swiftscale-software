import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COMPANY } from '../data/swiftscaleData';

/**
 * Slide-over Architecture Brief drawer displayed when clicking any in-house project card.
 * Keeps visitors on-site with pipeline stages and walkthrough CTA (zero external/GitHub links).
 */
export default function ProjectBriefDrawer({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-brief-overlay"
          className="fixed inset-0 z-[1000] flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          {/* Backdrop */}
          <div
            onClick={onClose}
            className="absolute inset-0 bg-[#070912]/70 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} architecture brief`}
            initial={{ x: '100%' }}
            animate={{ x: 0, transition: { type: 'spring', stiffness: 360, damping: 34 } }}
            exit={{ x: '100%', transition: { duration: 0.18, ease: 'easeIn' } }}
            className="relative z-10 w-full max-w-xl h-full bg-[#11131C] text-white border-l border-white/15 shadow-2xl flex flex-col justify-between overflow-y-auto"
          >
            <div className="p-5 sm:p-6 space-y-4">
              {/* Top Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-brand-sunset/20 text-brand-amber font-mono text-[10px] font-bold uppercase tracking-wider border border-brand-sunset/30">
                      {project.category}
                    </span>
                    <span className="font-mono text-[11px] text-white/60">
                      {project.badge}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                    {project.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close architecture brief"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition-colors flex-shrink-0"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>
              </div>

              {/* Overview */}
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                {project.summary}
              </p>

              {/* Problem Statement */}
              {project.architecture?.problem && (
                <div className="p-3.5 rounded-2xl bg-[#181B29] border border-white/10 space-y-1">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-brand-peach">
                    Engineering Challenge Solved
                  </span>
                  <p className="text-xs text-white/85 leading-relaxed">
                    {project.architecture.problem}
                  </p>
                </div>
              )}

              {/* Visual System Pipeline Flow */}
              {project.architecture?.pipeline && (
                <div className="space-y-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-brand-periwinkle">
                    System Execution Pipeline
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.architecture.pipeline.map((stage, idx) => (
                      <motion.div
                        key={stage}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.06 + idx * 0.04 }}
                        className="p-2.5 rounded-xl bg-[#191C2B] border border-white/10 flex items-center gap-2.5"
                      >
                        <span className="w-6 h-6 rounded-lg bg-brand-blue/25 border border-brand-periwinkle/30 text-brand-periwinkle font-mono text-[11px] font-bold flex items-center justify-center flex-shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="text-xs font-semibold text-white">{stage}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Capabilities List */}
              {project.architecture?.highlights && (
                <div className="space-y-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                    Key Architectural Capabilities
                  </span>
                  <ul className="space-y-1.5">
                    {project.architecture.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-white/85">
                        <span className="material-symbols-outlined text-[15px] text-emerald-400 mt-0.5 flex-shrink-0">
                          check_circle
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tech Stack */}
              <div className="space-y-1.5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-white/60">
                  Core Stack
                </span>
                <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-white/10 text-white/90 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Bottom CTA */}
            <div className="p-4 sm:px-6 border-t border-white/10 bg-[#0B0D14] flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-mono text-white/65">
                {project.metrics?.[0]?.value || 'In-House Engineering Build'}
              </div>
              <a
                href={COMPANY.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="shadow-tactile-sunset inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-sunset hover:bg-[#EE4E0E] text-white text-xs font-bold transition-colors"
              >
                <span>Book Technical Walkthrough</span>
                <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
              </a>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
