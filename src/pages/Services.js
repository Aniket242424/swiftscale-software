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
      'Reliable, maintainable test suites for web and APIs. Built by engineers who debug production releases — so your team never has to babysit red pipelines.',
    capabilities: [
      'Audit your existing suite — what to keep, fix, or replace',
      'Framework setup tuned cleanly to your stack',
      'Cross-browser coverage (Chrome, Firefox, Safari, Edge)',
      'API & contract testing alongside browser UI',
      'CI/CD wiring with Slack alerts on real failures',
      'Pairing sessions so your engineering team owns it after',
    ],
    tech: [
      { name: 'Playwright', slug: 'playwright' },
      { name: 'Selenium', slug: 'selenium' },
      { name: 'Cypress', slug: 'cypress' },
      { name: 'WebdriverIO', slug: 'webdriverio' },
      { name: 'Postman', slug: 'postman' },
      { name: 'GitHub Actions', slug: 'githubactions' },
      { name: 'Jenkins', slug: 'jenkins' },
      { name: 'GitLab CI', slug: 'gitlab' },
    ],
    accentClass: 'bg-orange-50 border-orange-200 text-brand-sunset',
    icon: 'bug_report',
  },
  {
    code: '02',
    name: 'Mobile Automation',
    tagline: 'iOS + Android. Real devices. Real reliability.',
    blurb:
      'Mobile tests that survive OS upgrades, gesture changes, and spotty network conditions. Deterministic smoke + regression on every build.',
    capabilities: [
      'Appium, Detox, XCUITest, Espresso — chosen per app stack',
      'Real device + emulator coverage at parallel scale',
      'BrowserStack, Sauce Labs, AWS Device Farm wired in',
      'Native gestures, deep links, biometrics & push notifications',
      'App-store release confidence on every release train',
      'Mobile-first CI/CD with smart parallel sharding',
    ],
    tech: [
      { name: 'Appium', slug: 'appium' },
      { name: 'Android', slug: 'android' },
      { name: 'iOS', slug: 'apple' },
      { name: 'React Native', slug: 'react' },
      { name: 'BrowserStack', slug: 'browserstack' },
      { name: 'Fastlane', slug: 'fastlane' },
      { name: 'Firebase', slug: 'firebase' },
    ],
    accentClass: 'bg-violet-50 border-violet-200 text-violet-700',
    icon: 'smartphone',
  },
  {
    code: '03',
    name: 'Cloud & DevOps',
    tagline: "Infra that scales. Bills that don't surprise.",
    blurb:
      'Cloud architecture and DevOps that hold up in production — without burning your AWS/GCP budget. Terraform, Kubernetes, and observability.',
    capabilities: [
      'Architecture review + zero-downtime migration roadmap',
      'Infrastructure as Code (Terraform, Pulumi)',
      'CI/CD pipelines that reliably build, test & deploy',
      'Kubernetes, Docker, serverless — chosen on merit',
      'Observability: monitoring, logging & real SLO alerts',
      'FinOps cloud cost audits + IAM security baseline',
    ],
    tech: [
      { name: 'AWS', slug: 'amazonwebservices' },
      { name: 'GCP', slug: 'googlecloud' },
      { name: 'Azure', slug: 'microsoftazure' },
      { name: 'Terraform', slug: 'terraform' },
      { name: 'Kubernetes', slug: 'kubernetes' },
      { name: 'Docker', slug: 'docker' },
      { name: 'Datadog', slug: 'datadog' },
      { name: 'Grafana', slug: 'grafana' },
    ],
    accentClass: 'bg-blue-50 border-blue-200 text-brand-blue',
    icon: 'cloud',
  },
  {
    code: '04',
    name: 'Full-Stack Software & AI Engineering',
    tagline: 'Idea to deployed. In weeks, not quarters.',
    blurb:
      'Custom web platforms, mobile apps, internal tools, and applied LLM/RAG agents — built from scratch or alongside your team. Production-ready from day one.',
    capabilities: [
      'Discovery sprint with fixed-quote scoping',
      'React, Next.js, TypeScript on the web',
      'React Native, Flutter, iOS + Android on mobile',
      'Node.js, Python (FastAPI), Java & Go microservices',
      'Multi-LLM AI agents, vector search & custom eval gates',
      'Dedicated senior team for builds + long-term scaling',
    ],
    tech: [
      { name: 'React', slug: 'react' },
      { name: 'Next.js', slug: 'nextdotjs' },
      { name: 'TypeScript', slug: 'typescript' },
      { name: 'Node.js', slug: 'nodedotjs' },
      { name: 'Python', slug: 'python' },
      { name: 'PostgreSQL', slug: 'postgresql' },
      { name: 'MongoDB', slug: 'mongodb' },
      { name: 'Tailwind CSS', slug: 'tailwindcss' },
    ],
    accentClass: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    icon: 'code',
  },
  {
    code: '05',
    name: 'Sales Funnel & CRM Engineering',
    tagline: 'Turn your site into a lead engine.',
    blurb:
      'Funnel engineering, CRM automation, and telemetry that converts traffic into qualified calls — complete technical wiring from form capture to pipeline reporting.',
    capabilities: [
      'High-converting landing pages + smart lead capture',
      'CRM setup & custom API sync (HubSpot, Zoho, Pipedrive)',
      'Automated nurture sequences + lead scoring triggers',
      'GA4, GTM & executive funnel telemetry dashboards',
      'Interactive ROI scorecards & technical lead magnets',
    ],
    tech: [
      { name: 'HubSpot', slug: 'hubspot' },
      { name: 'Zoho', slug: 'zoho' },
      { name: 'GA4', slug: 'googleanalytics' },
      { name: 'GTM', slug: 'googletagmanager' },
      { name: 'Mailchimp', slug: 'mailchimp' },
      { name: 'Calendly', slug: 'calendly' },
    ],
    accentClass: 'bg-pink-50 border-pink-200 text-brand-coral',
    icon: 'trending_up',
  },
];

const FEATURED_PROJECTS = [
  {
    name: 'QraftAI',
    role: 'Flagship Product',
    summary: 'AI agent that learns your web & mobile app and writes its own self-healing test suite. Built end-to-end by SwiftScale.',
    tech: ['Node.js', 'Python', 'Playwright', 'Claude', 'AWS'],
    links: [{ href: COMPANY.qraftUrl, label: 'Try it live' }],
    initials: 'QA',
    bg: 'bg-[#0F121C] text-white border-white/10',
    dark: true,
  },
  {
    name: 'Trading Agent',
    role: 'Algorithmic Trading · Live',
    summary: 'Multi-worker algorithmic trading system with real-time market data, regime detection, Upstox integration, and 3-lock capital safety gate.',
    tech: ['Python', 'Postgres', 'Redis', 'Upstox API', 'AWS'],
    links: [{ href: COMPANY.tradingDashboard, label: 'View live dashboard' }],
    initials: 'TA',
    bg: 'bg-white text-slate-950 border-white shadow-clay',
    dark: false,
  },
  {
    name: 'PixelLens',
    role: 'Built in 2020 · Open Source',
    summary: 'Pixel-precise visual regression engine built in C# + SpecFlow + Selenium with batch processing and actionable diff reporting.',
    tech: ['C#', 'SpecFlow', 'Selenium', 'BDD'],
    links: [
      { href: COMPANY.githubPixelLens, label: 'View on GitHub' },
      { href: COMPANY.pixelLensDemo, label: 'Watch demo' },
    ],
    initials: 'PL',
    bg: 'bg-[#FAF8FF] text-slate-950 border-violet-200 shadow-clay',
    dark: false,
  },
  {
    name: 'Mama Bhelwale',
    role: 'Client Site · Shipped in 2 Wks',
    summary: 'Full-stack restaurant website with interactive menu showcase, online ordering workflow, and mobile-first UX.',
    tech: ['React', 'Responsive UI', 'SEO'],
    links: [{ href: COMPANY.mamaBhelwale, label: 'Visit site' }],
    initials: 'MB',
    image: `${process.env.PUBLIC_URL}/projects/mama-bhelwale.jpg`,
    bg: 'bg-white text-slate-950 border-white shadow-clay',
    dark: false,
  },
];

const ENGAGEMENT_MODELS = [
  {
    name: 'Sprint Audit',
    duration: '1 week',
    fitFor: 'You have a system to diagnose',
    detail: 'Deep audit of your code, test suite, cloud infra, or AI pipeline. Written report with prioritized fixes — zero lock-in.',
  },
  {
    name: 'Project Build',
    duration: '4–12 weeks',
    fitFor: 'You have a product or build to ship',
    detail: 'Fixed scope, transparent milestones, and weekly production deploys. Complete handover to your engineering team.',
    popular: true,
  },
  {
    name: 'Embedded Senior Pod',
    duration: 'Monthly retainer',
    fitFor: 'You need ongoing senior velocity',
    detail: 'Principal SDET, full-stack, cloud, or AI engineers embedded straight into your Slack, Jira & GitHub.',
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#E8E3FD] text-slate-950">
      <TopBar />
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative pt-8 pb-14 px-4 overflow-hidden">
        <div className="absolute inset-0 grid-paper-light pointer-events-none opacity-65" />
        <div className="ghost-text text-[130px] md:text-[180px] -top-8 -right-4 text-indigo-400/20">
          BUILD
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 bg-white/95 rounded-[40px] p-8 sm:p-12 border border-white shadow-clay flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDE9FE] border border-violet-200 mb-6">
                  <span className="w-2 h-2 rounded-full bg-brand-sunset animate-pulse" />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-violet-950">
                    Services · Senior Engineering Pods
                  </span>
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 tracking-tight leading-[1.06] mb-5">
                  Engineering You Can{' '}
                  <span className="bg-gradient-to-r from-brand-sunset to-brand-blue bg-clip-text text-transparent">
                    Actually Hire.
                  </span>
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mb-8">
                  Test automation, mobile QA, cloud infrastructure, full-stack &amp; AI software development, and CRM funnels — delivered directly by senior builders. The exact same engineers behind QraftAI.
                </p>
              </div>

              <div className="flex flex-wrap gap-3.5">
                <a
                  href={COMPANY.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shadow-tactile-sunset inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-brand-sunset hover:bg-[#EE4E0E] text-white text-sm font-bold transition-all"
                >
                  <span>Book a Consultation</span>
                  <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                </a>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-[#EDE9FE] hover:bg-violet-200 text-brand-blue text-sm font-bold border border-violet-200 transition-colors"
                >
                  <span>See Our Work</span>
                  <span className="material-symbols-outlined text-[18px]">south</span>
                </a>
              </div>
            </motion.div>

            {/* Right Bespoke Pipeline Graphic */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="lg:col-span-5 bg-[#0F121C] text-white rounded-[40px] p-7 border border-white/10 shadow-tactile flex flex-col justify-between relative overflow-hidden grid-paper"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-brand-peach font-bold uppercase tracking-wider">Live CI Telemetry</span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold">
                  DEPLOYED
                </span>
              </div>

              <div className="my-6 bg-[#171B2B] rounded-2xl border border-white/10 p-4 font-mono text-xs space-y-2">
                <div className="flex items-center gap-1.5 pb-2 border-b border-white/10">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 text-white/45 text-[10px]">runs.swiftscale.io/pipeline</span>
                </div>
                <div className="flex items-center justify-between text-white/85">
                  <span><span className="text-emerald-400">✓</span> login.spec.ts</span>
                  <span className="text-white/40">12 passed</span>
                </div>
                <div className="flex items-center justify-between text-white/85">
                  <span><span className="text-emerald-400">✓</span> checkout.spec.ts</span>
                  <span className="text-white/40">34 passed</span>
                </div>
                <div className="flex items-center justify-between text-white/85">
                  <span><span className="text-emerald-400">✓</span> api.contract.test</span>
                  <span className="text-white/40">28 passed</span>
                </div>
                <div className="flex items-center justify-between text-white/85">
                  <span><span className="text-amber-400 animate-pulse">●</span> mobile.appium.ts</span>
                  <span className="text-brand-amber">running...</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center font-mono">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-xl font-black text-brand-amber">8+</div>
                  <div className="text-[10px] text-white/60">Yrs Exp</div>
                </div>
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-xl font-black text-brand-periwinkle">100%</div>
                  <div className="text-[10px] text-white/60">Senior Pods</div>
                </div>
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-xl font-black text-brand-sunset">360°</div>
                  <div className="text-[10px] text-white/60">Full Stack</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FIVE DETAILED SERVICE CARDS */}
      <section className="max-w-7xl mx-auto px-4 py-10 space-y-6">
        <div className="max-w-2xl">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-sunset bg-orange-100 px-3 py-1 rounded-full border border-orange-200">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-2">
            Five Core Practices. One Senior Roof.
          </h2>
        </div>

        <div className="space-y-6">
          {DETAILED_SERVICES.map((srv) => (
            <motion.div
              key={srv.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="rounded-[36px] bg-white border border-white shadow-clay overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left Summary Slab */}
              <div className="lg:col-span-4 bg-[#FAF8FF] border-b lg:border-b-0 lg:border-r border-violet-100 p-8 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center ${srv.accentClass}`}>
                    <span className="material-symbols-outlined text-[28px]">{srv.icon}</span>
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-400">SERVICE // {srv.code}</span>
                </div>
                <div className="mt-8">
                  <h3 className="text-2xl font-extrabold text-slate-950">{srv.name}</h3>
                  <p className="font-mono text-xs font-bold text-brand-sunset mt-1">{srv.tagline}</p>
                </div>
              </div>

              {/* Right Capabilities + Tech */}
              <div className="lg:col-span-8 p-8 space-y-6">
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{srv.blurb}</p>

                <div>
                  <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
                    What You Get
                  </div>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {srv.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 font-medium">
                        <span className="material-symbols-outlined text-[16px] text-brand-sunset mt-0.5 flex-shrink-0">
                          check_circle
                        </span>
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                    Tech We Deploy
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {srv.tech.map((t) => (
                      <span
                        key={t.name}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F3F0FE] text-slate-800 font-mono text-xs font-semibold border border-violet-100"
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
            </motion.div>
          ))}
        </div>
      </section>

      {/* SELECTED WORK */}
      <section id="work" className="max-w-7xl mx-auto px-4 py-12 space-y-6 scroll-mt-24">
        <div className="max-w-2xl">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-blue bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
            Selected Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-2">
            Built. Shipped. In Production.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {FEATURED_PROJECTS.map((proj) => (
            <div
              key={proj.name}
              className={`rounded-[34px] border p-7 flex flex-col justify-between space-y-6 ${proj.bg}`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-xs font-bold uppercase ${proj.dark ? 'text-brand-amber' : 'text-brand-sunset'}`}>
                    {proj.role}
                  </span>
                  <span className={`w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-xs font-mono ${proj.dark ? 'bg-white/10 text-white' : 'bg-[#EDE9FE] text-brand-blue'}`}>
                    {proj.initials}
                  </span>
                </div>

                {proj.image && (
                  <div className="rounded-2xl overflow-hidden h-44 border border-slate-100">
                    <img src={proj.image} alt={proj.name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                )}

                <h3 className="text-2xl font-extrabold">{proj.name}</h3>
                <p className={`text-sm leading-relaxed ${proj.dark ? 'text-white/75' : 'text-slate-600'}`}>
                  {proj.summary}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className={`px-2.5 py-1 rounded-full ${
                        proj.dark ? 'bg-white/10 text-white/90' : 'bg-[#F3F0FE] text-slate-800'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-4 pt-2 border-t border-current/10">
                  {proj.links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-xs font-mono font-bold hover:underline ${
                        proj.dark ? 'text-brand-amber' : 'text-brand-sunset'
                      }`}
                    >
                      <span>{l.label}</span>
                      <span className="material-symbols-outlined text-[15px]">arrow_outward</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ENGAGEMENT MODELS */}
      <section id="engagement" className="max-w-7xl mx-auto px-4 py-12 space-y-6 scroll-mt-24">
        <div className="max-w-2xl">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-sunset bg-orange-100 px-3 py-1 rounded-full border border-orange-200">
            How We Engage
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-2">
            Pick the Model That Fits.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {ENGAGEMENT_MODELS.map((m, idx) => (
            <div
              key={m.name}
              className={`rounded-[34px] p-8 flex flex-col justify-between relative ${
                m.popular
                  ? 'bg-[#0F121C] text-white border border-brand-sunset/40 shadow-tactile'
                  : 'bg-white text-slate-950 border border-white shadow-clay'
              }`}
            >
              {m.popular && (
                <span className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-brand-sunset text-white font-mono text-[10px] font-bold uppercase">
                  Most Popular
                </span>
              )}
              <div>
                <span className={`font-mono text-xs font-bold ${m.popular ? 'text-brand-amber' : 'text-brand-blue'}`}>
                  0{idx + 1} · {m.duration.toUpperCase()}
                </span>
                <h3 className="text-2xl font-extrabold mt-2">{m.name}</h3>
                <p className={`text-xs font-mono italic mt-1 mb-4 ${m.popular ? 'text-white/55' : 'text-slate-500'}`}>
                  For: {m.fitFor}
                </p>
                <p className={`text-sm leading-relaxed ${m.popular ? 'text-white/80' : 'text-slate-600'}`}>
                  {m.detail}
                </p>
              </div>
              <a
                href={COMPANY.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 py-3 text-center rounded-full text-xs font-bold font-mono transition-colors ${
                  m.popular
                    ? 'bg-brand-sunset text-white hover:bg-[#EE4E0E]'
                    : 'bg-[#EDE9FE] text-brand-blue hover:bg-violet-200'
                }`}
              >
                Schedule Sync →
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
