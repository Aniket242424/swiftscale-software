import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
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
      className={`w-full text-[11px] font-mono py-2.5 px-4 tracking-tight border-b ${
        isDark
          ? 'bg-[#0D0E11] text-[#e2bfb0] border-[#343538]'
          : 'bg-[#0D0F18] text-white/90 border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2 flex-shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-sunset opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-amber" />
          </span>
          <span className="font-medium text-white/90">
            AI Products &amp; Global Software Engineering · US (EST/PST) · UK (GMT/BST) · Pune, India (IST) · Zero Junior Handoffs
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
    <header className="sticky top-2 sm:top-3 z-50 w-full px-4 pt-2 pb-1">
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`max-w-7xl mx-auto backdrop-blur-xl transition-all duration-300 ${
          isDark
            ? `rounded-full px-4 sm:px-5 py-2 border border-[#343538] shadow-[0_16px_36px_rgba(0,0,0,0.45)] ${
                scrolled ? 'bg-[#1F1F23]/95' : 'bg-[#1F1F23]/88'
              }`
            : `rounded-[28px] px-4 sm:px-6 py-2.5 border border-white/80 shadow-[0_16px_36px_rgba(75,50,150,0.08)] ${
                scrolled ? 'bg-white/95' : 'bg-white/85'
              }`
        } flex items-center justify-between gap-3`}
      >
        {/* Brand Anchor with #navbar-logo target for IntroLogoReveal */}
        <Link id="navbar-logo" to="/" className="flex items-center gap-3 group flex-shrink-0">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-blue via-indigo-600 to-brand-sunset p-1 shadow-md flex items-center justify-center transition-transform group-hover:scale-105">
            <img
              src={`${process.env.PUBLIC_URL}/swiftscale-mark-white.png`}
              alt="SwiftScale Software Mark"
              className="h-6 w-auto object-contain select-none"
              draggable={false}
            />
          </div>
          <div className="flex flex-col leading-none">
            <span
              className={`font-extrabold text-base sm:text-lg tracking-tight transition-colors ${
                isDark
                  ? 'text-[#e3e2e6] group-hover:text-brand-periwinkle'
                  : 'text-slate-900 group-hover:text-brand-blue'
              }`}
            >
              Swift<span className="text-brand-sunset">Scale</span>
            </span>
            <span
              className={`text-[9px] font-mono font-bold tracking-[0.22em] uppercase mt-0.5 ${
                isDark ? 'text-brand-primary' : 'text-brand-sunset'
              }`}
            >
              Software
            </span>
          </div>
        </Link>

        {/* Desktop Offset Segmented Nav */}
        <nav
          className={`hidden lg:flex items-center gap-1 p-1.5 rounded-full text-[13px] font-semibold ${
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
                className={`px-4 py-1.5 rounded-full transition-all duration-200 ${
                  active
                    ? isDark
                      ? 'bg-[#0057fb] text-white shadow-sm font-bold'
                      : 'bg-white text-slate-950 shadow-sm font-bold'
                    : isDark
                    ? 'text-[#e2bfb0] hover:text-white hover:bg-white/5'
                    : 'text-slate-600 hover:text-slate-950 hover:bg-white/50'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Cluster */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <Link
            to="/products"
            className={`hidden md:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-mono text-xs font-bold transition-colors ${
              isDark
                ? 'bg-brand-periwinkle/10 border border-brand-periwinkle/30 text-brand-periwinkle hover:bg-brand-periwinkle/20 tactile-periwinkle-chip'
                : 'bg-violet-100 border border-violet-200 text-brand-blue hover:bg-violet-200'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-brand-sunset animate-pulse" />
            <span>Meet QraftAI</span>
          </Link>

          <a
            href={COMPANY.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-white text-xs font-bold transition-all shadow-md group ${
              isDark
                ? 'bg-[#ff6b00] hover:bg-[#e05b00]'
                : 'bg-[#0E111B] hover:bg-brand-sunset'
            }`}
          >
            <span>Book a 30-Min Call</span>
            <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
              <span className="material-symbols-outlined text-[13px]">arrow_forward</span>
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
            <span
              className={`block w-4 h-0.5 bg-current transition-all duration-300 ${
                menuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block w-4 h-0.5 bg-current transition-all duration-300 ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-4 h-0.5 bg-current transition-all duration-300 ${
                menuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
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
              className={`rounded-3xl p-4 shadow-2xl border flex flex-col gap-1.5 backdrop-blur-xl ${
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
                    className={`px-4 py-3 rounded-2xl text-sm font-bold transition-colors ${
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
                  className={`px-4 py-3 rounded-2xl text-center text-sm font-bold ${
                    isDark
                      ? 'bg-[#292a2d] text-brand-primary'
                      : 'bg-[#EDE9FE] text-brand-blue'
                  }`}
                >
                  Try QraftAI Live →
                </a>
                <a
                  href={COMPANY.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 rounded-2xl text-center text-sm font-bold bg-brand-sunset text-white"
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
