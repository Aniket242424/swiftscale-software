'use client';
import { useEffect, useRef, useState } from 'react';

/* Which of n steps a tall, sticky section has scrolled to. */
export default function useSteps(n) {
  const ref = useRef(null);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const on = () => {
      const r = ref.current.getBoundingClientRect();
      setStep(Math.min(n - 1, Math.max(0, Math.floor((-r.top / (r.height - innerHeight)) * n))));
    };
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    on();
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, [n]);
  const go = (i) => {
    const r = ref.current.getBoundingClientRect();
    window.scrollTo({ top: scrollY + r.top + ((i + 0.5) / n) * (r.height - innerHeight), behavior: 'smooth' });
  };
  return [ref, step, go];
}
