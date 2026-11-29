import React, { useEffect, useRef } from 'react';

/**
 * Clean 16:9 endless-loop showcase player for the QraftAI product demo video.
 */
export default function QraftVideoShowcase({ className = '' }) {
  const videoRef = useRef(null);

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
          // Browser may wait for visibility/user gesture before autoplay starts
        });
      }
    }
  }, []);

  return (
    <div
      className={`rounded-2xl overflow-hidden bg-[#080A14] border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.45)] ${className}`}
    >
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
