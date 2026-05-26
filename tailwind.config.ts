import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Comet LMS palette — wope-inspired deep purple-black with LMS-trust accents
        bg: {
          DEFAULT: '#0A0118',     // body bg, mirrors wope rgb(10,1,24)
          elevated: '#11062A',     // cards, nav blur surface
          higher: '#1A0B3A',       // hover elevated
        },
        accent: {
          DEFAULT: '#8B5CF6',      // electric violet
          hover: '#A78BFA',
          glow: '#C4B5FD',
        },
        indigo2: {
          DEFAULT: '#6366F1',
          glow: '#818CF8',
        },
        cyan2: {
          DEFAULT: '#22D3EE',
          glow: '#67E8F9',
        },
        line: 'rgba(255,255,255,0.08)',
        line2: 'rgba(255,255,255,0.14)',
        muted: 'rgba(255,255,255,0.62)',
        subtle: 'rgba(255,255,255,0.42)',
      },
      fontFamily: {
        // Inter for body, Geist or fallback for display (Rebond Grotesque is paid)
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 6vw + 1rem, 5.5rem)', { lineHeight: '1.05', letterSpacing: '-0.03em', fontWeight: '700' }],
        'display-lg': ['clamp(2.5rem, 4.5vw + 1rem, 4.25rem)', { lineHeight: '1.08', letterSpacing: '-0.025em', fontWeight: '700' }],
        'display-md': ['clamp(2rem, 3vw + 1rem, 3rem)', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
      },
      backgroundImage: {
        'gradient-text': 'linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.62) 100%)',
        'gradient-accent': 'linear-gradient(135deg, #8B5CF6 0%, #6366F1 50%, #22D3EE 100%)',
        'gradient-mesh': 'radial-gradient(60% 50% at 50% 0%, rgba(139,92,246,0.35) 0%, rgba(99,102,241,0.18) 35%, transparent 70%)',
        'gradient-glow': 'radial-gradient(40% 35% at 50% 100%, rgba(139,92,246,0.55) 0%, rgba(139,92,246,0.22) 30%, transparent 65%)',
        'grid-floor': 'linear-gradient(180deg, transparent 0%, rgba(139,92,246,0.18) 100%)',
      },
      boxShadow: {
        glow: '0 0 80px -10px rgba(139,92,246,0.45)',
        'glow-lg': '0 0 160px -20px rgba(139,92,246,0.55)',
        card: '0 1px 0 rgba(255,255,255,0.06) inset, 0 24px 48px -24px rgba(0,0,0,0.6)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      animation: {
        'float': 'float 8s ease-in-out infinite',
        'float-slow': 'float 12s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'gradient-shift': 'gradientShift 12s ease infinite',
        'fade-up': 'fadeUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.7' },
          '50%': { opacity: '1' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
