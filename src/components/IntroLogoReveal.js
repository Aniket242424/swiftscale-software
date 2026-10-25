import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * IntroLogoReveal Component
 * - Pure full-screen cinematic video reveal with pitch-black immersion.
 * - No UI buttons (no mute/unmute, no skip, no esc keys).
 * - Locks page scroll during playback.
 * - Plays only once per user session (persisted via localStorage).
 * - At climax (~12.3s), the logo animatically lifts off and flies directly into the navbar logo.
 * - Replayable for testing with URL parameter ?intro=true or ?replay=true.
 */
const IntroLogoReveal = ({ onComplete }) => {
  const [phase, setPhase] = useState('playing'); // 'playing' | 'animating' | 'done'
  const [targetCoords, setTargetCoords] = useState({ x: 0, y: 0, scale: 0.45 });
  const videoRef = useRef(null);
  const transitionTriggered = useRef(false);

  // Lock scroll while intro is visible
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  // Measure exact Navbar logo position
  const calculateTargetPosition = () => {
    const navLogo = document.getElementById('navbar-logo');
    if (navLogo) {
      const rect = navLogo.getBoundingClientRect();
      const centerScreenX = window.innerWidth / 2;
      const centerScreenY = window.innerHeight / 2;

      const deltaX = (rect.left + rect.width / 2) - centerScreenX;
      const deltaY = (rect.top + rect.height / 2) - centerScreenY;
      // Centered overlay logo height is ~88px; navbar logo height is ~36px
      const scale = rect.height > 0 ? (rect.height / 88) : 0.45;

      return { x: deltaX, y: deltaY, scale };
    }
    return {
      x: -window.innerWidth / 2 + 120,
      y: -window.innerHeight / 2 + 36,
      scale: 0.45
    };
  };

  // Trigger animation to navbar
  const triggerFlyTransition = () => {
    if (transitionTriggered.current) return;
    transitionTriggered.current = true;

    // Pause video at climax frame
    if (videoRef.current) {
      try {
        videoRef.current.pause();
      } catch (e) {
        // ignore
      }
    }

    const coords = calculateTargetPosition();
    setTargetCoords(coords);
    setPhase('animating');
  };

  // Video time tracking: climax of logo reveal is at 12.3s
  const handleTimeUpdate = () => {
    if (!videoRef.current || transitionTriggered.current) return;
    const { currentTime } = videoRef.current;
    if (currentTime >= 12.3) {
      triggerFlyTransition();
    }
  };

  // Handle final completion
  const handleAnimationEnd = () => {
    setPhase('done');
    try {
      localStorage.setItem('swiftscale_intro_v2', 'true');
    } catch (err) {
      // storage access fallback
    }
    if (onComplete) {
      onComplete();
    }
  };

  if (phase === 'done') return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 w-screen h-screen z-[99999] flex items-center justify-center overflow-hidden bg-black select-none pointer-events-auto"
        initial={{ opacity: 1 }}
        animate={{
          opacity: phase === 'animating' ? [1, 1, 0] : 1
        }}
        transition={{
          duration: 1.1,
          times: [0, 0.7, 1],
          ease: 'easeInOut'
        }}
      >
        {/* Full-screen Edge-to-Edge Cinematic Video */}
        <motion.div
          className="absolute inset-0 w-full h-full bg-black flex items-center justify-center"
          animate={{
            opacity: phase === 'animating' ? 0 : 1
          }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <video
            ref={videoRef}
            src={process.env.PUBLIC_URL + '/SwiftScale_Logo_Reveal.mp4'}
            autoPlay
            muted
            playsInline
            preload="auto"
            onTimeUpdate={handleTimeUpdate}
            onEnded={triggerFlyTransition}
            className="w-full h-full object-cover select-none"
            style={{
              transform: 'translate3d(0, 0, 0)',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden'
            }}
          />
        </motion.div>

        {/* Flying Logo Animation into Navbar */}
        {phase === 'animating' && (
          <motion.div
            className="absolute z-50 pointer-events-none flex items-center gap-3"
            initial={{
              x: 0,
              y: 0,
              scale: 1.15,
              opacity: 1
            }}
            animate={{
              x: targetCoords.x,
              y: targetCoords.y,
              scale: targetCoords.scale,
              opacity: [1, 1, 1, 0.95]
            }}
            transition={{
              duration: 1.05,
              ease: [0.16, 1, 0.3, 1] // Cinematic deceleration
            }}
            onAnimationComplete={handleAnimationEnd}
          >
            {/* White Bird with Orange Scale Bars */}
            <img
              src={process.env.PUBLIC_URL + '/swiftscale-mark-white.png'}
              alt="SwiftScale Logo"
              className="h-20 w-auto object-contain filter drop-shadow-[0_4px_20px_rgba(253,102,4,0.4)]"
            />

            {/* Wordmark */}
            <div className="flex flex-col leading-none">
              <span className="font-bold font-poppins text-white text-4xl tracking-tight drop-shadow-lg">
                Swift<span className="text-[#FD6604]">Scale</span>
              </span>
              <span className="text-white/80 text-[15px] font-semibold tracking-[0.28em] uppercase mt-1">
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
