import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './context/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'kw-green': '#007A3D',
        'kw-red':   '#CE1126',
        'kw-gold':  '#C8A84B',
        'kw-sand':  '#F5E6C8',
        'kw-dark':  '#0a1628',
        'kw-navy':  '#0d2240',
      },
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        amiri:  ['Amiri', 'serif'],
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          from: { transform: 'translateX(-100%)' },
          to:   { transform: 'translateX(0)' },
        },
        slideInRight: {
          from: { transform: 'translateX(100%)' },
          to:   { transform: 'translateX(0)' },
        },
      },
      animation: {
        'fade-in':        'fadeIn 0.3s ease forwards',
        'slide-in':       'slideIn 0.35s ease forwards',
        'slide-in-right': 'slideInRight 0.35s ease forwards',
      },
    },
  },
  plugins: [],
};

export default config;
