import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { COMPANY } from '../data/swiftscaleData';

const NAV_LINKS = [
  { label: 'Home',             href: '/' },
  { label: 'Products',         href: '/products' },
  { label: 'Services',         href: '/services' },
  { label: 'About & Founders', href: '/about' },
  { label: 'Careers',          href: '/careers' },
  { label: 'Contact',          href: '/contact' },
];

export function TopBar({ theme = 'light' }) {
  const isDark = theme === 'dark';
  return (
    <div
      className={`w-full text-[11px] font-mono py-2 px-4 tracking-tight border-b ${
        isDark
          ? 'bg-[#0D0E11] text-[#e2bfb0] border-[#343538]'
          : 'bg-[#0D0F18] text-white/90 border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-brand-amber flex-shrink-0" />
          <span className="font-medium text-white/90">
            Pune HQ · Serving US (EST/PST) · UK (GMT/BST) · Global Clients
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-4 text-white/75">
          <a
            className="hover:text-brand-peach transition-colors flex items-center gap-1.5"
            href={`mailto:${COMPANY.email}`}
          >
            <span className="material-symbols-outlined text-[13px] text-brand-sunset">mail</span>
            {COMPANY.email}
          </a>
          <span className="text-white/20">/</span>
          <a
            className="hover:text-brand-peach transition-colors flex items-center gap-1.5"
            href={COMPANY.whatsappHref}
            rel="noreferrer"
            target="_blank"
          >
            <span className="material-symbols-outlined text-[13px] text-emerald-400">chat</span>
            {COMPANY.phone}
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Navbar({ theme = 'light' }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isDark = theme === 'dark';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const isActive = (href) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <header className="sticky top-2 z-50 w-full px-4 pt-2 pb-1">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`max-w-7xl mx-auto backdrop-blur-xl transition-all duration-300 ${
          isDark
            ? `rounded-full px-4 py-2 border border-[#343538] shadow-[0_14px_30px_rgba(0,0,0,0.45)] ${
                scrolled ? 'bg-[#1F1F23]/95' : 'bg-[#1F1F23]/88'
              }`
            : `rounded-[24px] px-4 sm:px-5 py-2 border border-white/80 shadow-[0_12px_28px_rgba(75,50,150,0.08)] ${
                scrolled ? 'bg-white/95' : 'bg-white/85'
              }`
        } flex items-center justify-between gap-3`}
      >
        {/* Brand Anchor with #navbar-logo target for smooth intro glide */}
        <Link id="navbar-logo" to="/" className="flex items-center gap-2.5 group flex-shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-blue via-indigo-600 to-brand-sunset p-1 shadow-sm flex items-center justify-center transition-transform group-hover:scale-105">
            <img
              src={`${process.env.PUBLIC_URL}/swiftscale-mark-white.png`}
              alt="SwiftScale Software Mark"
              className="h-5 w-auto object-contain select-none"
              draggable={false}
            />
          </div>
          <div className="flex flex-col leading-none">
            <span
              className={`font-extrabold text-base tracking-tight transition-colors ${
                isDark
                  ? 'text-[#e3e2e6] group-hover:text-brand-periwinkle'
                  : 'text-slate-900 group-hover:text-brand-blue'
              }`}
            >
              Swift<span className="text-brand-sunset">Scale</span>
            </span>
            <span
              className={`text-[8.5px] font-mono font-bold tracking-[0.22em] uppercase mt-0.5 ${
                isDark ? 'text-brand-primary' : 'text-brand-sunset'
              }`}
            >
              Software
            </span>
          </div>
        </Link>

        {/* Desktop Nav Pills */}
        <LayoutGroup id={`nav-pills-${isDark ? 'dark' : 'light'}`}>
          <nav
            className={`hidden lg:flex items-center gap-1 p-1 rounded-full text-[13px] font-semibold ${
              isDark
                ? 'bg-[#292a2d]/95 border border-[#343538]'
                : 'bg-[#EBE5FD] border border-violet-200/80'
            }`}
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative px-3.5 py-1.5 rounded-full transition-colors duration-200 ${
                    active
                      ? isDark
                        ? 'text-white font-bold'
                        : 'text-slate-950 font-bold'
                      : isDark
                      ? 'text-[#e2bfb0] hover:text-white hover:bg-white/5'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-white/50'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`nav-active-pill-${isDark ? 'dark' : 'light'}`}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className={`absolute inset-0 rounded-full shadow-sm ${
                        isDark ? 'bg-[#0057fb]' : 'bg-white'
                      }`}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </LayoutGroup>

        {/* Action Cluster */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <a
            href={COMPANY.qraftUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-xs font-bold transition-colors ${
              isDark
                ? 'bg-brand-periwinkle/10 border border-brand-periwinkle/30 text-brand-periwinkle hover:bg-brand-periwinkle/20'
                : 'bg-violet-100 border border-violet-200 text-brand-blue hover:bg-violet-200'
            }`}
          >
            <span>Try QraftAI</span>
          </a>

          <a
            href={COMPANY.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-xs font-bold transition-all shadow-sm group ${
              isDark
                ? 'bg-[#ff6b00] hover:bg-[#e05b00]'
                : 'bg-[#0E111B] hover:bg-brand-sunset'
            }`}
          >
            <span>Book a Call</span>
            <span className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
              <span className="material-symbols-outlined text-[12px]">arrow_forward</span>
            </span>
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle Menu"
            className={`lg:hidden w-9 h-9 rounded-full flex flex-col items-center justify-center gap-1.5 transition-colors ${
              isDark ? 'bg-[#292a2d] text-white' : 'bg-[#EBE5FD] text-slate-900'
            }`}
          >
            <span className={`block w-4 h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-4 h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-4 h-0.5 bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </motion.div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden max-w-7xl mx-auto mt-2"
          >
            <div
              className={`rounded-2xl p-3 shadow-2xl border flex flex-col gap-1 backdrop-blur-xl ${
                isDark
                  ? 'bg-[#1b1b1f]/95 border-[#343538]'
                  : 'bg-white/95 border-white'
              }`}
            >
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                      active
                        ? isDark
                          ? 'bg-[#0057fb] text-white'
                          : 'bg-[#0E111B] text-white'
                        : isDark
                        ? 'text-white/80 hover:bg-white/5'
                        : 'text-slate-700 hover:bg-[#EDE9FE]'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-2 mt-1 border-t border-current/10 flex flex-col gap-2">
                <a
                  href={COMPANY.qraftUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-4 py-2.5 rounded-xl text-center text-sm font-bold ${
                    isDark ? 'bg-[#292a2d] text-brand-primary' : 'bg-[#EDE9FE] text-brand-blue'
                  }`}
                >
                  Try QraftAI Live →
                </a>
                <a
                  href={COMPANY.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl text-center text-sm font-bold bg-brand-sunset text-white"
                >
                  Book a 30-Min Discovery Call
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
