'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

/* Page-wide motion. The HTML is complete without it. */
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const all = gsap.utils.toArray;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ anchors: true, lerp: 0.09 });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // Headings: words rise out of their own baseline.
      all('[data-words]').forEach((el) => gsap.from(el.querySelectorAll('.w > span'), {
        yPercent: 115, rotate: 5, duration: 1.1, stagger: 0.05, ease: 'power4.out',
        scrollTrigger: { trigger: el, start: 'top 86%', once: true },
      }));
      // Statement: ink fills in as you read.
      all('[data-ink]').forEach((el) => gsap.fromTo(el.querySelectorAll('.w'), { opacity: 0.14 }, {
        opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 52%', scrub: 0.4 },
      }));
      // Product film: swings up from the table and fills the screen, then holds.
      all('[data-film]').forEach((el) => gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top 90%', end: 'bottom bottom', scrub: 0.5 },
      }).fromTo(el.querySelector('.frame'),
        { scale: 0.42, rotateX: 52, rotateY: -16, rotateZ: 13, yPercent: 12 },
        { scale: 1, rotateX: 0, rotateY: 0, rotateZ: 0, yPercent: 0, ease: 'power2.inOut', duration: 1 })
        .to({}, { duration: 0.35 }));
      all('[data-drift]').forEach((el) => {
        const d = +el.dataset.drift || 60;
        gsap.fromTo(el, { y: d }, { y: -d, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      all('[data-rows] > *').forEach((el) => gsap.from(el, {
        '--line': 0, duration: 1.2, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      }));
      return () => { gsap.ticker.remove(tick); lenis.destroy(); };
    });
    const io = new IntersectionObserver((es) => es.forEach(({ target, isIntersecting }) => {
      target.classList.toggle('live', isIntersecting);
      if (target.tagName === 'VIDEO') {
        if (isIntersecting && !matchMedia('(prefers-reduced-motion: reduce)').matches) target.play().catch(() => {});
        else target.pause();
      }
    }), { threshold: 0.15 });
    all('[data-loop], video').forEach((el) => io.observe(el));
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => { mm.revert(); io.disconnect(); };
  }, []);
  return null;
}
