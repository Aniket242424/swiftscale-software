import React, { useEffect, useRef, useState } from 'react';

/**
 * Responsive 16:9 endless-loop showcase player for QraftAI_Advertisement.mp4.
 * Starts muted for universal browser autoplay and exposes a one-click audio toggle
 * inside a slim top bar so the video frame remains 100% unobstructed.
 */
export default function QraftVideoShowcase({ className = '' }) {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;

    if (video.paused) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Browser may wait for visibility/user gesture; video element remains interactive
        });
      }
    }
  }, []);

  const toggleAudio = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    if (!nextMuted && video.paused) {
      video.play().catch(() => {});
    }
    setIsMuted(nextMuted);
  };

  return (
    <div
      className={`rounded-2xl overflow-hidden bg-[#0A0C18] border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.45)] ${className}`}
    >
      {/* Slim player bar keeps 100% of the 16:9 demo canvas unobstructed */}
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#0E1122] border-b border-white/10">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="text-[11px] font-mono text-white/75 truncate pl-1.5">
            qraftai-walkthrough.mp4
          </span>
        </div>

        <button
          type="button"
          onClick={toggleAudio}
          aria-label={isMuted ? 'Unmute QraftAI showcase video' : 'Mute QraftAI showcase video'}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-mono font-semibold transition-colors flex-shrink-0"
        >
          <span className="material-symbols-outlined text-[14px] text-brand-amber">
            {isMuted ? 'volume_off' : 'volume_up'}
          </span>
          <span>{isMuted ? 'Sound Off' : 'Sound On'}</span>
        </button>
      </div>

      <div className="relative w-full aspect-video bg-[#080A14]">
        <video
          ref={videoRef}
          src={`${process.env.PUBLIC_URL}/QraftAI_Advertisement.mp4`}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-contain block select-none"
        />
      </div>
    </div>
  );
}
