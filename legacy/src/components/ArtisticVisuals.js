import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/** Tactile 3D gradient clay flower emblem (from Stitch / MoveSync aesthetic) */
export function SculptedClayFlower({ className = 'w-28 h-28' }) {
  return (
    <motion.div
      animate={{ rotate: [0, 8, -4, 0] }}
      transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      className={`${className} floating-flower select-none pointer-events-none`}
    >
      <svg className="w-full h-full drop-shadow-xl" fill="none" viewBox="0 0 100 100">
        <defs>
          <radialGradient cx="40%" cy="35%" id="heroFlowerGrad" r="60%">
            <stop offset="0%" stopColor="#FFDD55" />
            <stop offset="60%" stopColor="#FF9F1C" />
            <stop offset="100%" stopColor="#E06700" />
          </radialGradient>
        </defs>
        <g transform="translate(50,50)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <rect
              key={angle}
              fill="url(#heroFlowerGrad)"
              height="32"
              rx="7.5"
              width="15"
              x="-7.5"
              y="-40"
              transform={`rotate(${angle})`}
            />
          ))}
          <circle fill="url(#heroFlowerGrad)" r="11" />
          <circle fill="#FFE066" opacity="0.85" r="6" />
        </g>
      </svg>
    </motion.div>
  );
}

/** Tactile 3D gradient lavender bell with coral badge */
export function SculptedBell({ className = 'w-12 h-12' }) {
  return (
    <div className={`${className} select-none pointer-events-none`}>
      <svg className="w-full h-full drop-shadow-md" fill="none" viewBox="0 0 64 64">
        <defs>
          <linearGradient id="miniBellGrad" x1="0" x2="64" y1="0" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D6CBFF" />
            <stop offset="100%" stopColor="#6E52F8" />
          </linearGradient>
        </defs>
        <path
          d="M32 8C23 8 20 16 20 28C20 38 14 42 12 44C10 46 12 48 16 48H48C52 48 54 46 52 44C50 42 44 38 44 28C44 16 41 8 32 8Z"
          fill="url(#miniBellGrad)"
        />
        <circle cx="32" cy="53" fill="#5835E5" r="4.5" />
        <circle cx="42" cy="18" fill="#FF4E74" r="6" />
        <text fill="white" fontSize="7.5" fontWeight="bold" textAnchor="middle" x="42" y="20.7">1</text>
      </svg>
    </div>
  );
}

/**
 * Bespoke CSS/SVG Sculpted Amber Resin & Glass Architectural Graphic
 * Inspired directly by user's Pinterest moodboard (image.png_1 & image.png_2)
 * Zero external fragile image dependencies!
 */
export function AcrylicResinSculpture() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: normX, y: normY });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative w-full h-full min-h-[210px] overflow-hidden rounded-3xl bg-gradient-to-br from-[#16192A] via-[#1B1732] to-[#0D0F18] border border-white/15 shadow-inner flex items-center justify-center p-4 group"
    >
      {/* Warm architectural light aura */}
      <div
        className="absolute -bottom-8 left-1/4 w-48 h-48 rounded-full blur-2xl opacity-75 transition-transform duration-700 group-hover:scale-110"
        style={{
          background: 'radial-gradient(circle, rgba(255,94,30,0.65) 0%, rgba(255,176,57,0.35) 45%, transparent 75%)',
          transform: `translate3d(${tilt.x * -10}px, ${tilt.y * -8}px, 0)`,
        }}
      />
      <div
        className="absolute -top-8 right-6 w-40 h-40 rounded-full blur-2xl opacity-60 transition-transform duration-500"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.5) 0%, transparent 70%)',
          transform: `translate3d(${tilt.x * 12}px, ${tilt.y * 10}px, 0)`,
        }}
      />

      {/* Isometric frosted resin fins reacting to pointer tilt */}
      <motion.div
        animate={{ rotateX: tilt.y * -6, rotateY: tilt.x * 8 }}
        transition={{ type: 'spring', stiffness: 160, damping: 20 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative w-64 h-44 flex items-center justify-center"
      >
        {/* Back glass slab */}
        <motion.div
          animate={{ y: [0, -4, 0], x: tilt.x * -6 }}
          transition={{ y: { duration: 6, repeat: Infinity, ease: 'easeInOut' }, x: { type: 'spring', stiffness: 140, damping: 18 } }}
          className="absolute w-32 h-36 rounded-2xl border border-white/25 backdrop-blur-md"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.14), rgba(196,181,253,0.06))',
            transform: 'perspective(600px) rotateY(-24deg) rotateZ(-6deg) translate(-28px, -8px)',
            boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.45), 0 18px 30px rgba(0,0,0,0.35)',
          }}
        />
        {/* Luminous amber resin slab */}
        <motion.div
          animate={{ y: [0, 5, 0], x: tilt.x * 5 }}
          transition={{ y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }, x: { type: 'spring', stiffness: 160, damping: 20 } }}
          className="relative w-32 h-32 rounded-2xl border border-amber-300/60 backdrop-blur-lg"
          style={{
            background: 'linear-gradient(135deg, rgba(255,176,57,0.78) 0%, rgba(255,94,30,0.88) 65%, rgba(255,67,101,0.75) 100%)',
            transform: 'perspective(600px) rotateY(-18deg) rotateZ(4deg)',
            boxShadow: 'inset 0 2px 3px rgba(255,255,255,0.65), 0 20px 35px rgba(255,94,30,0.4)',
          }}
        >
          {/* Specular prism core */}
          <div className="absolute inset-2 rounded-xl border border-white/25 bg-gradient-to-tr from-white/10 to-transparent flex flex-col justify-between p-3">
            <div className="flex items-center justify-between">
              <span className="w-2 h-2 rounded-full bg-white shadow-sm" />
              <span className="font-mono text-[9px] text-white/90 font-bold">v3.1</span>
            </div>
            <div className="font-mono text-[10px] text-white font-bold tracking-wider">
              AGENTIC CORE
            </div>
          </div>
        </motion.div>
        {/* Front clear acrylic cube */}
        <motion.div
          animate={{ y: [0, -5, 0], x: tilt.x * 11 }}
          transition={{ y: { duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }, x: { type: 'spring', stiffness: 180, damping: 18 } }}
          className="absolute w-20 h-20 rounded-xl border border-white/40 backdrop-blur-xl"
          style={{
            background: 'linear-gradient(145deg, rgba(255,255,255,0.22), rgba(255,255,255,0.04))',
            transform: 'perspective(600px) rotateY(15deg) translate(56px, 24px)',
            boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.7), 0 12px 24px rgba(0,0,0,0.35)',
          }}
        />
      </motion.div>

      {/* Bottom architectural caption overlay */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D0F18] via-[#0D0F18]/50 to-transparent flex items-end justify-between p-4">
        <span className="font-mono text-[11px] text-white/90">Headquartered in Pune · Engineering Transatlantic Scale</span>
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
      </div>
    </div>
  );
}

/** Starburst orbital vector emblem */
export function StarburstGlyph({ className = 'w-36 h-36 text-brand-primaryCont' }) {
  return (
    <svg className={`${className} fill-current animate-spin-slow`} viewBox="0 0 100 100">
      <path d="M50 0 C54 30 70 46 100 50 C70 54 54 70 50 100 C46 70 30 54 0 50 C30 46 46 30 50 0 Z" />
    </svg>
  );
}

const DEVICE_ZONES = [
  { key: 'EST', sub: 'NYC', ping: '24ms', status: 'US Morning Sync', selector: '#checkout-pay-btn' },
  { key: 'PST', sub: 'SFO', ping: '31ms', status: 'US West Pipeline', selector: '[data-testid="auth-otp"]' },
  { key: 'IST', sub: 'PUN', ping: '8ms',  status: 'Core Engineering HQ', selector: '#btn-submit', star: true },
  { key: 'GMT', sub: 'LON', ping: '18ms', status: 'UK FinTech Overlap', selector: '.order-ticket-row' },
  { key: 'SLA', sub: '99.9%', ping: '0%', status: 'Zero Flaky Noise', selector: 'aria-label="Confirm"' },
  { key: 'RUN', sub: '10x',  ping: '289ms', status: 'Parallel Browser Grid', selector: 'role=button[name="Pay"]' },
];

/** Interactive QraftAI Live Phone Device Mockup (Hero 4-col stack) */
export function InteractiveDeviceMockup() {
  const [activeKey, setActiveKey] = useState('IST');
  const [paused, setPaused] = useState(false);
  const activeZone = DEVICE_ZONES.find((z) => z.key === activeKey) || DEVICE_ZONES[2];

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => {
      setActiveKey((prev) => {
        const idx = DEVICE_ZONES.findIndex((z) => z.key === prev);
        return DEVICE_ZONES[(idx + 1) % DEVICE_ZONES.length].key;
      });
    }, 3400);
    return () => clearInterval(id);
  }, [paused]);

  const handleSelectZone = (key) => {
    setActiveKey(key);
    setPaused(true);
  };

  return (
    <div
      className="space-y-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3 }}
        className="w-full rounded-[44px] bg-[#10121B] p-4 border-[5px] border-[#252A3F] shadow-[0_25px_60px_rgba(15,10,40,0.35)] relative overflow-hidden"
      >
        {/* Dynamic Island Notch */}
        <div className="w-24 h-4 bg-black rounded-full mx-auto mb-3 flex items-center justify-end px-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        </div>

        {/* Device Header */}
        <div className="flex items-center justify-between px-2 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-amber via-rose-400 to-indigo-500 p-0.5">
              <div className="w-full h-full rounded-full bg-[#181B28] flex items-center justify-center text-white text-[10px] font-bold font-mono">
                AI
              </div>
            </div>
            <div>
              <div className="text-xs font-bold text-white leading-tight">qraftai-agent-v3.1</div>
              <div className="text-[9px] text-white/50 font-mono">Live Execution Engine</div>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono text-[9px] font-bold border border-emerald-500/30">
            Autonomous Active
          </span>
        </div>

        {/* Tactile Lavender Hero Card with 3D Clay Flower */}
        <div className="relative rounded-3xl bg-[#CDC5FF] p-4 text-slate-900 overflow-hidden mb-3 shadow-inner">
          <div className="relative z-10 max-w-[66%] space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wide text-violet-900 font-mono">
              Autonomous QA Pod
            </span>
            <h3 className="text-lg font-extrabold text-slate-900 leading-tight">Zero Flaky Tests</h3>
            <p className="text-[10px] text-slate-700 font-medium leading-snug">
              Ingests Jira tickets &amp; auto-repairs selectors on PRs.
            </p>
            <div className="flex items-center gap-1 pt-1">
              <div className="flex -space-x-1.5">
                <span className="w-5 h-5 rounded-full bg-brand-sunset text-white text-[8px] font-bold flex items-center justify-center ring-2 ring-white">
                  SD
                </span>
                <span className="w-5 h-5 rounded-full bg-brand-blue text-white text-[8px] font-bold flex items-center justify-center ring-2 ring-white">
                  OM
                </span>
                <span className="w-5 h-5 rounded-full bg-amber-500 text-white text-[8px] font-bold flex items-center justify-center ring-2 ring-white">
                  QA
                </span>
              </div>
              <span className="ml-1 px-2 py-0.5 rounded-full bg-[#0E111B] text-white font-mono text-[9px] font-bold">
                +Senior Pod
              </span>
            </div>
          </div>

          <SculptedClayFlower className="absolute -right-3 -top-2 w-28 h-28" />
        </div>

        {/* Interactive Cylindrical Selector Strip with sliding pill */}
        <div className="grid grid-cols-6 gap-1 bg-[#181B28] p-1.5 rounded-2xl mb-3 border border-white/5 text-[9px] font-mono">
          {DEVICE_ZONES.map((zone) => {
            const isActive = zone.key === activeKey;
            return (
              <button
                key={zone.key}
                type="button"
                onClick={() => handleSelectZone(zone.key)}
                className={`relative flex flex-col items-center py-1.5 rounded-xl transition-colors cursor-pointer ${
                  isActive
                    ? 'text-slate-900 font-extrabold'
                    : 'text-white/55 hover:text-white hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="device-zone-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-white shadow-md"
                  />
                )}
                <span className="relative z-10 flex items-center">
                  {isActive && zone.star ? (
                    <span className="material-symbols-outlined text-[9px] text-brand-sunset">star</span>
                  ) : (
                    <span>{zone.key}</span>
                  )}
                </span>
                <span className={`relative z-10 font-bold text-[10px] ${isActive ? 'text-slate-900' : 'text-white'}`}>
                  {zone.sub}
                </span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Bento Sub-tiles inside Phone */}
        <div className="grid grid-cols-2 gap-2 mb-2">
          {/* Warm Amber Card with 3D Bell */}
          <div className="bg-[#F8A838] rounded-3xl p-3 text-slate-950 flex flex-col justify-between relative overflow-hidden h-32 shadow-sm">
            <div>
              <div className="text-[9px] font-bold uppercase tracking-wider text-amber-950 font-mono">Speed</div>
              <div className="text-sm font-extrabold leading-tight mt-0.5">10x Faster QA</div>
              <div className="text-[9px] text-amber-950/80 font-mono">Chrome · iOS · Android</div>
            </div>
            <div className="flex items-center gap-1 text-[9px] font-mono font-bold text-amber-950">
              <span className="material-symbols-outlined text-[11px]">verified</span>
              <span>Zero Scripts</span>
            </div>
            <SculptedBell className="absolute right-0 bottom-2 w-12 h-12" />
          </div>

          {/* Cool Lavender Card — smoothly updates with active pill */}
          <div className="bg-[#99A7FF] rounded-3xl p-3 text-slate-950 flex flex-col justify-between relative overflow-hidden h-32 shadow-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeZone.key}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col justify-between h-full"
              >
                <div>
                  <div className="text-[9px] font-bold uppercase tracking-wider text-indigo-950 font-mono">
                    {activeZone.key} Telemetry
                  </div>
                  <div className="text-sm font-extrabold leading-tight mt-0.5">{activeZone.ping} Sync</div>
                  <div className="text-[9px] text-indigo-950 font-mono">{activeZone.status}</div>
                </div>
                <div className="text-[9px] font-mono font-bold text-indigo-950 truncate" title={activeZone.selector}>
                  Healed: {activeZone.selector}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Pink Pill Status Widget */}
        <div className="bg-[#FF4E74] rounded-2xl p-2.5 flex items-center justify-between text-white">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-2 py-0.5 bg-black/25 rounded-full font-mono text-[9px] font-bold flex-shrink-0">
              PASS 289ms
            </span>
            <span className="text-[11px] font-bold truncate">4K Replay + HAR Log Ready</span>
          </div>
          <span className="material-symbols-outlined text-[15px] flex-shrink-0">videocam</span>
        </div>
      </motion.div>

      {/* Floating Sprint Status Pill */}
      <div className="p-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-white shadow-tactile flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          <span className="font-mono text-xs font-bold text-slate-900">QraftAI Agent · Ready</span>
        </div>
        <span className="text-[10px] font-mono font-bold uppercase text-brand-blue bg-blue-50 px-2.5 py-0.5 rounded-full">
          Web &amp; Mobile
        </span>
      </div>
    </div>
  );
}
