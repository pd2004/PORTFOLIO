/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#090A0B',
        graphite: '#17191A',
        charcoal: '#222526',
        bone: '#E8E6DF',
        sage: {
          DEFAULT: '#A6B6A0',
          dim: '#768A70',
        },
        steel: {
          DEFAULT: '#8295A8',
          dim: '#5A6B7D',
        },
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'serif'],
        sans: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
        '160': '40rem',
      },
      letterSpacing: {
        'tightest': '-0.06em',
        'ultra': '0.3em',
      },
      animation: {
        'fade-in': 'fadeIn 1.2s ease forwards',
        'pulse-slow': 'pulseSlow 4s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '0.6' },
        },
      },
    },
  },
  plugins: [],
};
