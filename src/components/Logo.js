import React from 'react';
import { motion } from 'framer-motion';

/**
 * SwiftScale Logo component
 * Features the bird in flight with ascending growth scale bars.
 * Subtitle updated to 'SOFTWARE' (singular).
 *
 * Color tokens:
 *  - tone="light" → for dark backgrounds (default; used by Navbar/Footer)
 *  - tone="dark"  → for light backgrounds
 */
const Logo = ({ className = '', size = 'default', tone = 'light', id }) => {
  const dims = {
    small: { markHeight: 28, text: 'text-base', sub: 'text-[8px]' },
    default: { markHeight: 36, text: 'text-xl', sub: 'text-[9.5px]' },
    large: { markHeight: 48, text: 'text-2xl', sub: 'text-[11.5px]' }
  };
  const d = dims[size] || dims.default;

  const swiftColor = tone === 'dark' ? 'text-[#022448]' : 'text-white';
  const subColor = tone === 'dark' ? 'text-[#022448]/75' : 'text-white/70';
  const markSrc = tone === 'dark'
    ? process.env.PUBLIC_URL + '/swiftscale-mark.png'
    : process.env.PUBLIC_URL + '/swiftscale-mark-white.png';

  return (
    <motion.div
      id={id}
      className={`flex items-center gap-2.5 ${className}`}
      whileHover={{ scale: 1.04 }}
      transition={{ duration: 0.2 }}
    >
      {/* Mark: Bird in flight with growth scale bars */}
      <img
        src={markSrc}
        alt="SwiftScale Logo"
        style={{ height: `${d.markHeight}px`, width: 'auto' }}
        className="object-contain select-none transition-transform"
        draggable={false}
      />

      {/* Wordmark: SwiftScale SOFTWARE */}
      <div className="flex flex-col leading-none select-none">
        <span className={`font-bold font-poppins ${swiftColor} ${d.text} tracking-tight`}>
          Swift<span className="text-[#FD6604]">Scale</span>
        </span>
        <span className={`${subColor} ${d.sub} font-semibold tracking-[0.26em] uppercase mt-0.5`}>
          Software
        </span>
      </div>
    </motion.div>
  );
};

export default Logo;
