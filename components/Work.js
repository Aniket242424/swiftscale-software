'use client';
import { Roll, Words } from './Text';
import { COMPANY } from '@/lib/site';

function Turbine() {
  return (
    <svg viewBox="0 0 640 460" className="art">
      <circle cx="320" cy="200" r="166" fill="#0b3a6e" /><circle cx="320" cy="200" r="148" fill="#c9dcf0" />
      <g className="rotor">
        {Array.from({ length: 9 }, (_, i) => i * 40).map((a) => <path key={a} d="M320 200 C338 150 372 116 386 76 C350 62 322 70 306 82 C312 124 306 166 320 200Z" fill={a % 80 ? '#00244a' : '#1d5a9c'} transform={`rotate(${a} 320 200)`} />)}
      </g>
      <circle cx="320" cy="200" r="36" fill="#fff" /><circle cx="320" cy="200" r="20" fill="#fd6604" className="hot" />
      <path className="trace" pathLength="1" d="M60 420 L110 416 L140 422 L180 412 L220 420 L260 410 L300 418 L340 404 L370 416 L400 394 L430 414 L460 384 L490 408 L520 372 L550 402 L585 350" fill="none" stroke="#fd6604" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}
function Code() {
  return (
    <div className="art code">
      <pre>{'void set_name(user_t *u,\n              const char *in) {'}</pre>
      <div className="swap"><pre className="bad">{'  strcpy(u->name, in);'}</pre><pre className="good">{'  snprintf(u->name,\n    sizeof u->name, "%s", in);'}</pre></div>
      <pre>{'  u->updated = now();\n}'}</pre>
    </div>
  );
}
function Flow() {
  const d = 'M90 90 H330 C480 90 550 130 550 230 C550 330 480 370 330 370 H90';
  return (
    <svg viewBox="0 0 640 460" className="art flow">
      <path d={d} fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="6" />
      <path className="pulse" pathLength="1" d={d} fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" />
      {[[90, 90, 'Failed'], [330, 90, 'Diagnose'], [550, 230, 'Patch'], [330, 370, 'Run again'], [90, 370, 'Passed']].map(([x, y, t], i) => (
        <g key={t} transform={`translate(${x} ${y})`}>
          <circle r="36" fill={i === 4 ? '#fff' : '#00244a'} />
          {i === 4 ? <path d="M-13 1L-4 11L14 -10" fill="none" stroke="#c94800" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /> : i === 0 ? <path d="M-10 -10L10 10M10 -10L-10 10" stroke="#fff" strokeWidth="7" strokeLinecap="round" /> : <circle r="9" fill="#fff" />}
          <text y="68" textAnchor="middle">{t}</text>
        </g>
      ))}
    </svg>
  );
}
function Repair() {
  return (
    <div className="art repair">
      <div className="ghost">Pay now</div>
      <div className="real">Place order</div>
      <svg viewBox="0 0 24 24" className="hand"><path d="M4 2l15 11-7 1.2L8.5 21z" /></svg>
    </div>
  );
}

const WORK = [
  ['MachinaOracle', 'Forecasts machine failures from sensor data and traces their cause on a 3D twin of the plant. Five models score the risk, explain the root cause, and weigh repair against replacement.', 'Python, Next.js, Three.js, ChromaDB', Turbine, 'sky'],
  ['QraftAI', 'An AI agent that tests web and mobile apps, and repairs its own tests when a screen changes. Every failure comes with a video replay, console output and network trace.', 'Chrome, Firefox, Safari, Edge, iOS, Android', Repair, 'blue', COMPANY.qraft],
  ['Secure Code Coach', 'A VS Code extension that finds unsafe C and C++ as you type. It shows how an attacker could use the flaw, suggests the fix, and remembers how your team solved it last time.', 'TypeScript, VS Code API, vector search', Code, 'ink'],
  ['ReForge', 'Works out why a browser test broke, whether a button moved or the page was slow. It patches only the code that needs it, then runs the test again to confirm.', 'TypeScript, Playwright, React Flow', Flow, 'orange'],
];

const tilt = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', (e.clientX - r.left) / r.width - 0.5);
  e.currentTarget.style.setProperty('--y', (e.clientY - r.top) / r.height - 0.5);
};
const flat = (e) => { e.currentTarget.style.setProperty('--x', 0); e.currentTarget.style.setProperty('--y', 0); };

export default function Work() {
  return (
    <section id="work" className="work">
      <div className="up wrap">
        <Words>More things we have made</Words>
        <div className="tiles">
          {WORK.map(([name, text, tools, Art, tone, href], i) => (
            <article key={name} className="roll-on" data-drift={i % 2 ? 50 : 10}>
              <div className={`tile ${tone}`} data-loop="" onPointerMove={tilt} onPointerLeave={flat} aria-hidden="true"><Art /></div>
              <h3>{href ? <a href={href} target="_blank" rel="noopener noreferrer"><Roll>{name}</Roll></a> : <Roll>{name}</Roll>}</h3>
              <p>{text}</p>
              <p className="tools">{tools}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
