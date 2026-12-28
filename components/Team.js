'use client';
import { useEffect, useRef, useState } from 'react';
import { Words } from './Text';
import { TEAM } from '@/lib/site';

const N = TEAM.length;
const face = (x, low) => x.photo && <img className="face" src={x.photo} alt={`Portrait of ${x.name}`} width="800" height="1000" decoding="async" {...(low ? { fetchPriority: 'low' } : { loading: 'lazy' })} />;
const line = (l) => l.split('~').map((x, i) => (i % 2 ? <s key={i}>{x}</s> : x));

/*
  Scrolling down moves the panels sideways, one person at a time, then the page carries on.
  Two sticky layers: colours and photos under the beads, words over them.
  The photo inside .person only shows when motion is reduced and the first layer is hidden.
*/
export default function Team() {
  const run = useRef(null);
  const [who, setWho] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const el = run.current;
    const on = () => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      const raw = Math.min(N - 1, Math.max(0, p * N - 0.5));
      // Each person holds for a moment before the next one arrives.
      const f = Math.min(1, Math.max(0, ((raw % 1) - 0.2) / 0.6));
      const pos = Math.floor(raw) + f * f * (3 - 2 * f);
      el.style.setProperty('--pos', pos.toFixed(4));
      setWho(Math.round(pos));
      // The row of names steps out while two colours share the screen.
      const mid = pos % 1;
      el.style.setProperty('--names', Math.max(0, 1 - 8 * Math.min(mid, 1 - mid)).toFixed(3));
    };
    on();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, []);
  const go = (i) => {
    const r = run.current.getBoundingClientRect();
    scrollTo({ top: scrollY + r.top + ((i + 0.5) / N) * (r.height - innerHeight), behavior: 'smooth' });
  };
  const m = TEAM[who];
  return (
    <>
      <section id="team" className="team">
        <div className="spot team-spot" data-form="people" />
        <div className="up wrap team-head">
          <Words>You work with the people who write the code.</Words>
          <p>Four founders and an AI architect, with backgrounds in Amazon engineering, enterprise testing and applied AI. The people on your first call are the people who build your product.</p>
        </div>
      </section>
      <section className={`team-run ${m.tone}${m.dark ? ' dark' : ''}`} ref={run} aria-label="Meet the team">
        <div className="run-bg">
          <div className="track">{TEAM.map((x, i) => <div key={x.name} className={x.tone} style={{ '--i': i }}>{face(x, true)}</div>)}</div>
          <div className={`spot run-spot${m.photo ? ' badge' : ''}`} aria-hidden="true" data-form={m.form} />
        </div>
        <div className="up run-in">
          <ul className="track">
            {TEAM.map((x, i) => (
              <li key={x.name} className={`person ${x.tone}${x.dark ? ' dark' : ''}${i === who ? ' on' : ''}`} style={{ '--i': i, '--size': x.size }}>
                {face(x)}
                <blockquote>
                  <p>{x.quote.map((l, k) => <span className="ql" key={l} style={{ '--k': k }}>{k === 0 && '“'}{line(l)}{k === x.quote.length - 1 && !x.more && '”'} </span>)}</p>
                  {x.more && <p className="more">{x.more.map((l, k) => <span className="ql" key={l} style={{ '--k': k + 2 }}>{l}{k === x.more.length - 1 && '”'} </span>)}</p>}
                </blockquote>
                <div className="who"><h3>{x.name}</h3><p>{x.role}</p></div>
                <p className="bio">{x.bio}</p>
              </li>
            ))}
          </ul>
          <div className={`names${m.dark ? ' light' : ''}`}>
            {TEAM.map((x, i) => <button type="button" key={x.name} onClick={() => go(i)} aria-current={i === who ? 'true' : undefined}>{x.name.split(' ')[0]}</button>)}
          </div>
        </div>
      </section>
      <section className="hire"><p className="up wrap">We are hiring engineers in Pune. <a href="/careers">See open roles</a></p></section>
    </>
  );
}
