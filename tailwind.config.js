/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // ─── GOTH BRAND COLORS ───────────────────────────────────────────────
      colors: {
        goth: {
          bg:        '#0a0608',
          bg2:       '#110b0e',
          bg3:       '#1a1015',
          line:      '#2a1820',
          line2:     '#3d2030',
          red:       '#8b1a2f',
          'red-glow':'#c0243f',
          'red-dim': '#5c1120',
          'red-faint':'#1e0a10',
          text:      '#d4c4c8',
          'text-dim':'#7a6068',
          'text-faint':'#3d2830',
          cream:     '#e8d8dc',
          'cream-soft':'#dfd0d4',
        },
      },

      // ─── TYPOGRAPHY ──────────────────────────────────────────────────────
      fontFamily: {
        serif:  ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans:   ['Outfit', 'sans-serif'],
        mono:   ['"DM Mono"', 'monospace'],
      },

      // ─── SPACING (adds to defaults, doesn't replace) ─────────────────────
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },

      // ─── FONT SIZES ──────────────────────────────────────────────────────
      fontSize: {
        '2xs': ['0.62rem', { lineHeight: '1rem', letterSpacing: '0.2em' }],
        'xs':  ['0.72rem', { lineHeight: '1.2rem' }],
      },

      // ─── LETTER SPACING ──────────────────────────────────────────────────
      letterSpacing: {
        widest2: '0.3em',
        widest3: '0.35em',
      },

      // ─── BORDER RADIUS ───────────────────────────────────────────────────
      borderRadius: {
        none: '0px',   // keeps the sharp goth aesthetic
      },

      // ─── BOX SHADOW ──────────────────────────────────────────────────────
      boxShadow: {
        'red-glow':  '0 8px 24px rgba(192, 36, 63, 0.3)',
        'red-faint': '0 4px 16px rgba(139, 26, 47, 0.15)',
        'red-massive':'0 0 80px rgba(139, 26, 47, 0.12)',
      },

      // ─── BACKGROUND IMAGE ────────────────────────────────────────────────
      backgroundImage: {
        'red-top-line': 'linear-gradient(90deg, #c0243f, transparent)',
        'red-radial':   'radial-gradient(circle, rgba(139,26,47,0.07) 0%, transparent 70%)',
        'line-right':   'linear-gradient(to right, #3d2030, transparent)',
        'line-bottom':  'linear-gradient(to bottom, #5c1120, transparent)',
      },

      // ─── KEYFRAMES + ANIMATIONS ──────────────────────────────────────────
      keyframes: {
        breathe: {
          '0%, 100%': { opacity: '0.4', transform: 'translateX(-50%) translateY(0)' },
          '50%':       { opacity: '1',   transform: 'translateX(-50%) translateY(6px)' },
        },
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideRight: {
          '0%':   { width: '0%' },
          '100%': { width: '100%' },
        },
        cursorPulse: {
          '0%, 100%': { transform: 'translate(-50%, -50%) scale(1)' },
          '50%':       { transform: 'translate(-50%, -50%) scale(1.4)' },
        },
      },
      animation: {
        breathe:     'breathe 3s ease-in-out infinite',
        'fade-up':   'fadeUp 0.7s cubic-bezier(0.23, 1, 0.32, 1) forwards',
        'slide-right':'slideRight 0.4s cubic-bezier(0.23, 1, 0.32, 1) forwards',
      },

      // ─── TRANSITION TIMING ───────────────────────────────────────────────
      transitionTimingFunction: {
        'out-quart': 'cubic-bezier(0.23, 1, 0.32, 1)',
        'in-out-quart': 'cubic-bezier(0.77, 0, 0.175, 1)',
      },

      // ─── MIN HEIGHT ──────────────────────────────────────────────────────
      minHeight: {
        'dvh': '100dvh',
      },
    },
  },
  plugins: [],
}
