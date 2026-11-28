/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Legacy (kept for student-projects / legal pages)
        navy: '#0E111B',
        teal: '#0EA5A4',
        purple: '#7C3AED',
        // Brand system
        brand: {
          lavender:    '#EDE9FE',
          lilac:       '#DDD6FE',
          softPurple:  '#C4B5FD',
          canvas:      '#E8E3FD',
          amber:       '#FFB039',
          peach:       '#FFD8A8',
          sunset:      '#FF5E1E',
          coral:       '#FF4365',
          blue:        '#0F52FF',
          navy:        '#0E111B',
          darkSurface: '#141724',
          darkCard:    '#191D2E',
          darkBorder:  '#262C42',
          obsidian:    '#121316',
          primary:     '#ffb693',
          primaryCont: '#ff6b00',
          periwinkle:  '#B6C4FF',
          electricBlue:'#0057fb',
        }
      },
      fontFamily: {
        jakarta:   ['"Plus Jakarta Sans"', 'sans-serif'],
        mono:      ['"JetBrains Mono"', 'monospace'],
        newsreader:['Newsreader', 'serif'],
        // Legacy
        poppins:   ['Poppins', 'sans-serif'],
        inter:     ['Inter', 'sans-serif'],
      },
      boxShadow: {
        clay:          '0 20px 40px -15px rgba(99,102,241,0.15), inset 0 2px 2px rgba(255,255,255,0.8), inset 0 -3px 6px rgba(0,0,0,0.04)',
        'clay-amber':  '0 16px 32px -8px rgba(255,94,30,0.28), inset 0 2px 2px rgba(255,255,255,0.6), inset 0 -2px 4px rgba(0,0,0,0.12)',
        'clay-dark':   '0 25px 50px -12px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.12)',
        'clay-coral':  '0 16px 32px -8px rgba(255,67,101,0.28), inset 0 2px 2px rgba(255,255,255,0.5)',
        glass:         '0 12px 32px rgba(100,75,200,0.08), inset 0 0 0 1px rgba(255,255,255,0.6)',
        tactile:       '0 10px 0 0 #0C0F17, 0 14px 20px rgba(0,0,0,0.18)',
        'tactile-sunset': '0 8px 0 0 #D43E00, 0 12px 18px rgba(255,94,30,0.3)',
        'inner-glow':  'inset 0 0 40px rgba(99,102,241,0.08)',
        'glow-sunset': '0 0 40px rgba(255,94,30,0.3)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
      },
      animation: {
        'gradient':     'gradient 15s ease infinite',
        'float':        'float 6s ease-in-out infinite',
        'float-slow':   'float 9s ease-in-out infinite',
        'float-med':    'float 7s ease-in-out infinite',
        'pulse-slow':   'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow':    'spin 20s linear infinite',
        'ticker':       'ticker 30s linear infinite',
        'ping-slow':    'ping 2.5s cubic-bezier(0, 0, 0.2, 1) infinite',
        'slide-up':     'slideUp 0.6s ease forwards',
        'fade-in':      'fadeIn 0.4s ease forwards',
        'marquee':      'marquee 25s linear infinite',
        'marquee2':     'marquee2 25s linear infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { 'background-size': '200% 200%', 'background-position': 'left center' },
          '50%':      { 'background-size': '200% 200%', 'background-position': 'right center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-18px)' },
        },
        ticker: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        marquee2: {
          '0%':   { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      },
      backgroundImage: {
        'gradient-radial':  'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':   'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'grid-paper':       'linear-gradient(rgba(99,102,241,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.06) 1px, transparent 1px)',
        'grid-dark':        'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid': '48px 48px',
      }
    },
  },
  plugins: [],
}
