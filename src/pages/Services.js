import React from 'react';
import { motion } from 'framer-motion';
import Navbar, { TopBar } from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppWidget from '../components/WhatsAppWidget';
import { COMPANY } from '../data/swiftscaleData';

const iconUrl = (slug) => `https://cdn.simpleicons.org/${slug}/0F52FF`;

const DETAILED_SERVICES = [
  {
    code: '01',
    name: 'Test Automation',
    tagline: 'Stop shipping flakes.',
    blurb:
      'Reliable, maintainable test suites for web and APIs built by senior SDETs—plus CI/CD integration and pairing so your team owns the suite cleanly.',
    capabilities: [
      'Audit existing suites — what to keep, fix, or replace',
      'Framework setup tuned cleanly to your stack',
      'Cross-browser coverage (Chrome, Firefox, Safari, Edge)',
      'API & contract testing alongside UI flows',
      'CI/CD wiring with actionable alerts on real failures',
    ],
    tech: [
      { name: 'Playwright', slug: 'playwright' },
      { name: 'Selenium', slug: 'selenium' },
      { name: 'Cypress', slug: 'cypress' },
      { name: 'WebdriverIO', slug: 'webdriverio' },
      { name: 'Postman', slug: 'postman' },
      { name: 'GitHub Actions', slug: 'githubactions' },
      { name: 'Jenkins', slug: 'jenkins' },
    ],
    accentClass: 'bg-orange-50 border-orange-200 text-brand-sunset',
    icon: 'bug_report',
  },
  {
    code: '02',
    name: 'Mobile Automation',
    tagline: 'iOS + Android. Real devices.',
    blurb:
      'Mobile suites resilient across OS upgrades, native gestures, and device form factors. Smoke and regression on every mobile build.',
    capabilities: [
      'Appium, Detox, XCUITest, Espresso — chosen per stack',
      'Real device + emulator coverage in parallel',
      'BrowserStack, Sauce Labs & AWS Device Farm integration',
      'Native gestures, deep links & push notification checks',
    ],
    tech: [
      { name: 'Appium', slug: 'appium' },
      { name: 'Android', slug: 'android' },
      { name: 'iOS', slug: 'apple' },
      { name: 'React Native', slug: 'react' },
      { name: 'BrowserStack', slug: 'browserstack' },
      { name: 'Fastlane', slug: 'fastlane' },
    ],
    accentClass: 'bg-violet-50 border-violet-200 text-violet-700',
    icon: 'smartphone',
  },
  {
    code: '03',
    name: 'Cloud & DevOps',
    tagline: "Infra that scales. Bills that don't surprise.",
    blurb:
      'Cloud architecture and DevOps built for production stability without bloated cloud bills across AWS, GCP, Azure, and Kubernetes.',
    capabilities: [
      'Architecture review & clean infrastructure migration',
      'Infrastructure as Code with Terraform / Pulumi',
      'Automated CI/CD deployment pipelines',
      'Kubernetes, Docker, monitoring & cloud cost audits',
    ],
    tech: [
      { name: 'AWS', slug: 'amazonwebservices' },
      { name: 'GCP', slug: 'googlecloud' },
      { name: 'Azure', slug: 'microsoftazure' },
      { name: 'Terraform', slug: 'terraform' },
      { name: 'Kubernetes', slug: 'kubernetes' },
      { name: 'Docker', slug: 'docker' },
      { name: 'Grafana', slug: 'grafana' },
    ],
    accentClass: 'bg-blue-50 border-blue-200 text-brand-blue',
    icon: 'cloud',
  },
  {
    code: '04',
    name: 'Full-Stack Software & AI Engineering',
    tagline: 'Idea to deployed. Production-ready.',
    blurb:
      'Custom web applications, mobile apps, CRM dashboards, and AI agent workflows engineered end-to-end across your tech stack.',
    capabilities: [
      'Discovery week with transparent scoped milestones',
      'React, Next.js, TypeScript web frontends',
      'React Native & Flutter cross-platform mobile apps',
      'Node.js, Python, Java & Go APIs + LLM agents',
    ],
    tech: [
      { name: 'React', slug: 'react' },
      { name: 'Next.js', slug: 'nextdotjs' },
      { name: 'TypeScript', slug: 'typescript' },
      { name: 'Node.js', slug: 'nodedotjs' },
      { name: 'Python', slug: 'python' },
      { name: 'PostgreSQL', slug: 'postgresql' },
      { name: 'MongoDB', slug: 'mongodb' },
    ],
    accentClass: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    icon: 'code',
  },
  {
    code: '05',
    name: 'Sales Funnel & CRM Engineering',
    tagline: 'Turn your site into a lead engine.',
    blurb:
      'High-converting landing pages, HubSpot / Zoho / Pipedrive wiring, lead scoring, and GA4 reporting that turn visits into booked calls.',
    capabilities: [
      'Landing pages + lead capture automation',
      'HubSpot, Zoho & Pipedrive CRM integration',
      'Automated email nurture & lead routing triggers',
      'GA4, GTM & executive funnel telemetry',
    ],
    tech: [
      { name: 'HubSpot', slug: 'hubspot' },
      { name: 'Zoho', slug: 'zoho' },
      { name: 'GA4', slug: 'googleanalytics' },
      { name: 'GTM', slug: 'googletagmanager' },
      { name: 'Calendly', slug: 'calendly' },
    ],
    accentClass: 'bg-pink-50 border-pink-200 text-brand-coral',
    icon: 'trending_up',
  },
];

const ENGAGEMENT_MODELS = [
  {
    name: 'Sprint Audit',
    duration: '1 week',
    fitFor: 'You have a system to diagnose',
    detail: 'Audit code, tests, cloud infra, or AI pipelines. Receive a prioritized action plan—zero commitment.',
  },
  {
    name: 'Project Build',
    duration: '4–12 weeks',
    fitFor: 'You have a product or build to ship',
    detail: 'Fixed scope, clear milestones, weekly deploys, and full code ownership handover.',
    popular: true,
  },
  {
    name: 'Embedded Senior Team',
    duration: 'Monthly retainer',
    fitFor: 'You need ongoing engineering capacity',
    detail: 'Experienced engineers embedded directly in your Slack, Jira & GitHub shipping every sprint.',
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#E8E3FD] text-slate-950 relative overflow-x-hidden">
      <div className="absolute inset-0 grid-paper-light pointer-events-none opacity-55" />
      <TopBar />
      <Navbar />

      <section className="relative pt-5 pb-8 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-8 bg-white/95 rounded-[30px] p-6 sm:p-9 border border-white shadow-clay flex flex-col justify-between"
            >
              <div>
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#EDE9FE] text-brand-blue font-mono text-[11px] font-bold uppercase mb-4">
                  Services
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight mb-4">
                  Engineering You Can{' '}
                  <span className="bg-gradient-to-r from-brand-sunset to-brand-blue bg-clip-text text-transparent">
                    Actually Hire.
                  </span>
                </h1>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mb-6">
                  Test automation, mobile QA, cloud infrastructure, full-stack &amp; AI software development, and CRM workflows—by senior engineers from the team that built QraftAI.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={COMPANY.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shadow-tactile-sunset inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-sunset hover:bg-[#EE4E0E] text-white text-sm font-bold"
                >
                  <span>Book a Consultation</span>
                  <span className="material-symbols-outlined text-[16px]">calendar_month</span>
                </a>
                <a
                  href="#practices"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#EDE9FE] text-brand-blue text-sm font-bold"
                >
                  Browse Practices ↓
                </a>
              </div>
            </motion.div>

            <div className="lg:col-span-4 bg-[#0F121C] text-white rounded-[30px] p-6 border border-white/10 shadow-tactile flex flex-col justify-between">
              <div className="space-y-2">
                <span className="font-mono text-xs text-brand-peach font-bold uppercase">Why Teams Engage Us</span>
                <div className="text-2xl font-extrabold text-white">Senior Builders. One Roof.</div>
                <p className="text-xs text-white/70 leading-relaxed">
                  8+ years of enterprise automation experience across testing, dev, mobile, and cloud.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 font-mono text-center mt-5">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-xl font-black text-brand-amber">8+ Yrs</div>
                  <div className="text-[10px] text-white/60">Enterprise QA</div>
                </div>
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-xl font-black text-brand-periwinkle">US · UK</div>
                  <div className="text-[10px] text-white/60">Client Overlap</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="practices" className="max-w-7xl mx-auto px-4 py-6 space-y-5 scroll-mt-24">
        {DETAILED_SERVICES.map((srv) => (
          <div
            key={srv.code}
            className="rounded-[28px] bg-white border border-white shadow-clay overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-4 bg-[#FAF8FF] border-b lg:border-b-0 lg:border-r border-violet-100 p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${srv.accentClass}`}>
                  <span className="material-symbols-outlined text-[24px]">{srv.icon}</span>
                </div>
                <span className="font-mono text-xs font-bold text-slate-400">{srv.code}</span>
              </div>
              <div className="mt-5">
                <h3 className="text-xl font-extrabold text-slate-950">{srv.name}</h3>
                <p className="font-mono text-xs font-bold text-brand-sunset mt-1">{srv.tagline}</p>
              </div>
            </div>

            <div className="lg:col-span-8 p-6 space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">{srv.blurb}</p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {srv.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 font-medium">
                    <span className="material-symbols-outlined text-[16px] text-brand-sunset mt-0.5 flex-shrink-0">
                      check_circle
                    </span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
                {srv.tech.map((t) => (
                  <span
                    key={t.name}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3F0FE] text-slate-800 font-mono text-xs font-semibold border border-violet-100"
                  >
                    <img
                      src={iconUrl(t.slug)}
                      alt=""
                      className="w-3.5 h-3.5"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    {t.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      <section id="engagement" className="max-w-7xl mx-auto px-4 pt-4 pb-12 space-y-4 scroll-mt-24">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">How We Engage</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ENGAGEMENT_MODELS.map((m, idx) => (
            <div
              key={m.name}
              className={`rounded-[26px] p-6 flex flex-col justify-between relative ${
                m.popular
                  ? 'bg-[#0F121C] text-white border border-brand-sunset/40 shadow-tactile'
                  : 'bg-white text-slate-950 border border-white shadow-clay'
              }`}
            >
              {m.popular && (
                <span className="absolute -top-2.5 right-5 px-3 py-0.5 rounded-full bg-brand-sunset text-white font-mono text-[10px] font-bold uppercase">
                  Popular
                </span>
              )}
              <div>
                <span className={`font-mono text-xs font-bold ${m.popular ? 'text-brand-amber' : 'text-brand-blue'}`}>
                  0{idx + 1} · {m.duration.toUpperCase()}
                </span>
                <h3 className="text-xl font-extrabold mt-1.5">{m.name}</h3>
                <p className={`text-xs font-mono mt-1 mb-3 ${m.popular ? 'text-white/55' : 'text-slate-500'}`}>
                  {m.fitFor}
                </p>
                <p className={`text-sm leading-relaxed ${m.popular ? 'text-white/80' : 'text-slate-600'}`}>{m.detail}</p>
              </div>
              <a
                href={COMPANY.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-6 py-2.5 text-center rounded-full text-xs font-bold font-mono ${
                  m.popular ? 'bg-brand-sunset text-white' : 'bg-[#EDE9FE] text-brand-blue'
                }`}
              >
                Book 30-Min Call →
              </a>
            </div>
          ))}
        </div>
      </section>

      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
