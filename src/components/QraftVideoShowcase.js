import React, { useEffect, useRef } from 'react';

/**
 * Clean 16:9 endless-loop showcase player for the QraftAI product demo video.
 * Uses IntersectionObserver to play when scrolled into view and pause offscreen,
 * framed with a soft ambient aura behind the card.
 */
export default function QraftVideoShowcase({ className = '' }) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return undefined;

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;

    const tryPlay = () => {
      if (video.paused) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            // Browser may wait for visibility/user gesture before autoplay starts
          });
        }
      }
    };

    if (typeof IntersectionObserver === 'undefined') {
      tryPlay();
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          tryPlay();
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={`relative group ${className}`}>
      {/* Subtle ambient glow behind the video card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1.5 rounded-[20px] bg-gradient-to-r from-brand-sunset/30 via-indigo-500/20 to-brand-amber/30 blur-lg opacity-60 group-hover:opacity-90 transition-opacity duration-500"
      />
      <div className="relative rounded-2xl overflow-hidden bg-[#080A14] border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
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
    </div>
  );
}
