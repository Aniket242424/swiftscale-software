import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const INTRO_STORAGE_KEY = 'swiftscale_intro_seen_v4';

/**
 * IntroLogoReveal
 * - Plays once per newly opened tab/session (persisted in sessionStorage so refreshes never replay it).
 * - Waits until the tab is visible so background-loaded tabs never consume the intro unseen.
 * - Uses edge-matched #F6F0E7 backdrop + object-contain so 100% of the 1080p reveal fits uncropped on desktop & mobile.
 * - Crossfades cleanly from the settled final logo into #navbar-logo's exact coordinates.
 */
const IntroLogoReveal = ({ onComplete }) => {
  const [phase, setPhase] = useState('playing'); // 'playing' | 'animating' | 'done'
  const [targetCoords, setTargetCoords] = useState({ x: 0, y: 0, scale: 0.35 });
  const videoRef = useRef(null);
  const transitionTriggered = useRef(false);

  const calculateTargetPosition = useCallback(() => {
    const navLogo = document.getElementById('navbar-logo');
    if (navLogo) {
      const rect = navLogo.getBoundingClientRect();
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      const deltaX = rect.left + rect.width / 2 - centerX;
      const deltaY = rect.top + rect.height / 2 - centerY;
      // Centered lockup height ~150px; navbar brand badge ~42px
      const scale = rect.height > 0 ? Math.min(Math.max(rect.height / 145, 0.25), 0.5) : 0.32;
      return { x: deltaX, y: deltaY, scale };
    }
    return {
      x: -window.innerWidth / 2 + 110,
      y: -window.innerHeight / 2 + 54,
      scale: 0.32,
    };
  }, []);

  const triggerFlyTransition = useCallback(() => {
    if (transitionTriggered.current) return;
    transitionTriggered.current = true;

    if (videoRef.current) {
      try {
        videoRef.current.pause();
      } catch (e) {
        // ignore
      }
    }

    setTargetCoords(calculateTargetPosition());
    setPhase('animating');
  }, [calculateTargetPosition]);

  const ensurePlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video || transitionTriggered.current) return;
    if (document.visibilityState === 'hidden') return;

    // Ensure muted/inline properties before calling play() (avoids React 18 muted attribute race)
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.playbackRate = 1.0;

    if (video.paused) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch((err) => {
          // Ignore harmless AbortError from StrictMode remounts or competing autoPlay
          if (err && err.name === 'AbortError') return;
          if (err && err.name === 'NotAllowedError') {
            triggerFlyTransition();
          }
        });
      }
    }
  }, [triggerFlyTransition]);

  // Persist in sessionStorage once visible so refreshes never replay, while background tabs don't consume it unseen
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let safetyTimer = null;

    const activateIfVisible = () => {
      if (document.visibilityState !== 'visible') {
        if (videoRef.current && !videoRef.current.paused) {
          videoRef.current.pause();
        }
        return;
      }

      try {
        const search = new URLSearchParams(window.location.search);
        if (search.get('intro') !== 'true' && search.get('replay') !== 'true') {
          sessionStorage.setItem(INTRO_STORAGE_KEY, 'true');
        }
      } catch (e) {
        // storage access fallback
      }

      ensurePlayback();

      if (!safetyTimer) {
        // Safety fallback in case autoplay is blocked or stream stalls
        safetyTimer = setTimeout(() => {
          triggerFlyTransition();
        }, 11000);
      }
    };

    activateIfVisible();
    document.addEventListener('visibilitychange', activateIfVisible);

    return () => {
      if (safetyTimer) clearTimeout(safetyTimer);
      document.removeEventListener('visibilitychange', activateIfVisible);
      document.body.style.overflow = originalOverflow;
    };
  }, [ensurePlayback, triggerFlyTransition]);

  const handleTimeUpdate = () => {
    if (!videoRef.current || transitionTriggered.current) return;
    const { currentTime, duration } = videoRef.current;
    if (duration && currentTime >= Math.max(duration - 0.32, duration * 0.9)) {
      triggerFlyTransition();
    }
  };

  const handleAnimationEnd = () => {
    setPhase('done');
    if (onComplete) onComplete();
  };

  if (phase === 'done') return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 w-screen h-screen z-[99999] flex items-center justify-center overflow-hidden bg-[#F6F0E7] select-none"
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === 'animating' ? [1, 1, 0] : 1 }}
        transition={{ duration: 0.95, times: [0, 0.55, 1], ease: 'easeInOut' }}
      >
        {/* Full-fit responsive 16:9 reveal matching #F6F0E7 seamlessly */}
        <motion.div
          className="absolute inset-0 w-full h-full flex items-center justify-center p-0 sm:p-4"
          animate={{ opacity: phase === 'animating' ? 0 : 1 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
        >
          <video
            ref={videoRef}
            src={`${process.env.PUBLIC_URL}/SwiftScale_Logo_Reveal.mp4`}
            autoPlay
            muted
            playsInline
            preload="auto"
            onLoadedMetadata={ensurePlayback}
            onCanPlay={ensurePlayback}
            onTimeUpdate={handleTimeUpdate}
            onEnded={triggerFlyTransition}
            onError={triggerFlyTransition}
            className="w-full h-full max-w-full max-h-full object-contain select-none"
          />
        </motion.div>

        {/* Centered Logo Lockup matching video end-frame, gliding cleanly into Navbar */}
        {phase === 'animating' && (
          <motion.div
            className="relative z-50 pointer-events-none flex flex-col items-center justify-center text-center"
            initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            animate={{
              x: targetCoords.x,
              y: targetCoords.y,
              scale: targetCoords.scale,
              opacity: [1, 1, 0.9, 0],
            }}
            transition={{
              duration: 0.9,
              ease: [0.16, 1, 0.3, 1],
            }}
            onAnimationComplete={handleAnimationEnd}
          >
            <img
              src={`${process.env.PUBLIC_URL}/swiftscale-mark.png`}
              alt="SwiftScale"
              className="h-16 sm:h-20 w-auto object-contain mb-2"
            />
            <div className="flex flex-col leading-none">
              <span className="font-extrabold text-[#022448] text-4xl sm:text-5xl tracking-tight">
                Swift<span className="text-[#FD6604]">Scale</span>
              </span>
              <span className="text-[#022448]/85 text-xs sm:text-sm font-bold tracking-[0.34em] uppercase mt-1.5">
                Software
              </span>
            </div>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default IntroLogoReveal;
