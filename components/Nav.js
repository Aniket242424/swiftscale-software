'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Mark from './Mark';
import { Roll } from './Text';

const LINKS = [['AppealDesk', '/#appealdesk'], ['Services', '/#services'], ['Work', '/#work'], ['Team', '/#team'], ['Careers', '/careers']];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [top, setTop] = useState(true);
  const [tone, setTone] = useState({ dark: false, bg: '#fff' });
  useEffect(() => {
    let last = scrollY;
    const secs = [...document.querySelectorAll('main > section')];
    const on = () => {
      if (Math.abs(scrollY - last) > 6) { setHidden(scrollY > last && scrollY > 200); last = scrollY; }
      setTop(scrollY < 80);
      const s = secs.find((x) => { const r = x.getBoundingClientRect(); return r.top <= 40 && r.bottom > 40; });
      if (s) {
        const own = getComputedStyle(s).backgroundColor;
        const bg = own === 'rgba(0, 0, 0, 0)' ? '#fff' : own;
        const dark = s.classList.contains('dark');
        setTone((p) => (p.bg === bg && p.dark === dark ? p : { bg, dark }));
      }
    };
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    addEventListener('scroll', on, { passive: true });
    addEventListener('keydown', esc);
    on();
    return () => { removeEventListener('scroll', on); removeEventListener('keydown', esc); };
  }, []);
  return (
    <header className={`nav${hidden && !open ? ' up' : ''}${tone.dark ? ' on-dark' : ''}${open ? ' open' : ''}`} style={{ '--bar': top ? 'transparent' : tone.bg }} onFocus={() => setHidden(false)}>
      <Link href="/" className="brand" aria-label="SwiftScale Software, home"><Mark /><span>SwiftScale</span></Link>
      <button type="button" className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav id="menu" aria-label="Main">
        {LINKS.map(([t, h]) => <a key={h} className="roll-on" href={h} onClick={() => setOpen(false)}><Roll>{t}</Roll></a>)}
        <a className="btn small" href="/#contact" onClick={() => setOpen(false)}>Talk to us</a>
      </nav>
    </header>
  );
}
