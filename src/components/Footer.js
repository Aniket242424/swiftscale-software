import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY } from '../data/swiftscaleData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#0D0F18] text-white/80 pt-16 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="flex items-center gap-3 w-fit group">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-brand-blue to-violet-500 p-1 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <img
                  src={`${process.env.PUBLIC_URL}/swiftscale-mark-white.png`}
                  alt="SwiftScale Software Brand Mark"
                  className="h-5 w-auto object-contain"
                />
              </div>
              <span className="text-xl font-extrabold text-white">
                Swift<span className="text-brand-sunset">Scale</span>
              </span>
            </Link>

            <p className="text-sm text-white/60 max-w-sm leading-relaxed">
              Engineering Intelligent Products. Scaling Global Teams. High-conviction engineering partners for forward-thinking enterprises.
            </p>

            <div className="space-y-2 text-xs font-mono text-white/60">
              <p className="flex items-start gap-2">
                <span className="material-symbols-outlined text-[16px] text-brand-peach">location_on</span>
                <span>{COMPANY.hqLine}</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-brand-peach">mail</span>
                <a className="hover:text-brand-peach transition-colors" href={`mailto:${COMPANY.email}`}>
                  {COMPANY.email}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-brand-peach">call</span>
                <a className="hover:text-brand-peach transition-colors" href={COMPANY.phoneHref}>
                  {COMPANY.phone}
                </a>
              </p>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <a
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:bg-brand-sunset hover:text-white transition-all"
                href={COMPANY.linkedin}
                rel="noreferrer"
                target="_blank"
              >
                <span className="material-symbols-outlined text-[18px]">share</span>
              </a>
              <a
                aria-label="GitHub PixelLens"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:bg-brand-sunset hover:text-white transition-all"
                href={COMPANY.githubPixelLens}
                rel="noreferrer"
                target="_blank"
              >
                <span className="material-symbols-outlined text-[18px]">code</span>
              </a>
              <a
                aria-label="QraftAI"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:bg-brand-sunset hover:text-white transition-all"
                href={COMPANY.qraftUrl}
                rel="noreferrer"
                target="_blank"
              >
                <span className="material-symbols-outlined text-[18px]">public</span>
              </a>
            </div>
          </div>

          {/* 4 Categorized Nav Link Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="space-y-3">
              <h3 className="font-mono text-xs text-white font-bold uppercase tracking-wider">Products</h3>
              <ul className="space-y-2 text-xs text-white/60 font-medium">
                <li>
                  <a
                    href={COMPANY.qraftUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-brand-peach transition-colors flex items-center gap-1.5"
                  >
                    <span>QraftAI</span>
                    <span className="px-1.5 py-0.5 rounded bg-brand-sunset text-white text-[9px] font-mono font-bold">
                      Flagship
                    </span>
                  </a>
                </li>
                <li>
                  <Link className="hover:text-brand-peach transition-colors" to="/products#algorithmic-trading">
                    Trading Agent
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-brand-peach transition-colors flex items-center gap-1.5" to="/products#pixellens-oss">
                    <span>PixelLens</span>
                    <span className="px-1.5 py-0.5 rounded bg-white/10 text-white/80 text-[9px] font-mono">
                      OSS
                    </span>
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-brand-peach transition-colors" to="/products#flagship-qraftai">
                    Pricing &amp; Tiers
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-mono text-xs text-white font-bold uppercase tracking-wider">Services</h3>
              <ul className="space-y-2 text-xs text-white/60 font-medium">
                <li><Link className="hover:text-brand-peach transition-colors" to="/services">Custom Web &amp; SaaS</Link></li>
                <li><Link className="hover:text-brand-peach transition-colors" to="/services">Mobile Engineering</Link></li>
                <li><Link className="hover:text-brand-peach transition-colors" to="/services">AI Agents &amp; LLMs</Link></li>
                <li><Link className="hover:text-brand-peach transition-colors" to="/services">Test Automation &amp; SDET</Link></li>
                <li><Link className="hover:text-brand-peach transition-colors" to="/services">Cloud &amp; DevOps</Link></li>
                <li><Link className="hover:text-brand-peach transition-colors" to="/services">CRM &amp; Growth Funnels</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-mono text-xs text-white font-bold uppercase tracking-wider">Company</h3>
              <ul className="space-y-2 text-xs text-white/60 font-medium">
                <li><Link className="hover:text-brand-peach transition-colors" to="/about">About SwiftScale</Link></li>
                <li><Link className="hover:text-brand-peach transition-colors" to="/about#founders">Leadership &amp; Founders</Link></li>
                <li>
                  <Link className="hover:text-brand-peach transition-colors flex items-center gap-1.5" to="/careers">
                    <span>Careers</span>
                    <span className="px-1.5 py-0.5 rounded bg-brand-blue text-white text-[9px] font-mono">
                      Pune
                    </span>
                  </Link>
                </li>
                <li><Link className="hover:text-brand-peach transition-colors" to="/affiliate">Sales Partner Program</Link></li>
                <li><Link className="hover:text-brand-peach transition-colors" to="/student-projects">Student Projects</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-mono text-xs text-white font-bold uppercase tracking-wider">Engagement</h3>
              <ul className="space-y-2 text-xs text-white/60 font-medium">
                <li><Link className="hover:text-brand-peach transition-colors" to="/contact">Book Discovery Call</Link></li>
                <li><Link className="hover:text-brand-peach transition-colors" to="/services#engagement">Sprint Audit (1 Wk)</Link></li>
                <li><Link className="hover:text-brand-peach transition-colors" to="/privacy-policy">Privacy Policy</Link></li>
                <li><Link className="hover:text-brand-peach transition-colors" to="/terms-of-service">Terms of Service</Link></li>
                <li><Link className="hover:text-brand-peach transition-colors" to="/cookie-policy">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Subfoot */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-white/45">
          <p>© {year} SwiftScale Software. All rights reserved. · Built in Pune, India · Serving US, UK &amp; Global Clients.</p>
          <div className="flex items-center gap-4">
            <span>ISO-Ready &amp; Enterprise Security</span>
            <span>·</span>
            <span>Zero Junior Handoffs</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
