/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#07080A',
          900: '#0C0E12',
          850: '#101318',
          800: '#151920',
          700: '#1E232D',
          600: '#2A313E',
        },
        ivory: '#F5F4F0',
        silver: {
          200: '#D4D7DD',
          300: '#B0B6C0',
          400: '#9298A2',
          500: '#6C7380',
          600: '#494F5A',
        },
        amberx: {
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#E57A12',
          700: '#B45309',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Unbounded', 'Manrope', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        amber: '0 0 60px -15px rgba(245, 158, 11, 0.35)',
        'amber-sm': '0 0 28px -8px rgba(245, 158, 11, 0.45)',
        studio: '0 32px 90px -30px rgba(0, 0, 0, 0.85)',
      },
      backgroundImage: {
        'amber-gradient': 'linear-gradient(135deg, #FBBF24 0%, #F59E0B 50%, #EA580C 100%)',
        'metallic-line':
          'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.18) 50%, rgba(255,255,255,0) 100%)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
        'slow-pulse': {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.9' },
        },
        'scroll-line': {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'top', opacity: '0' },
          '35%': { transform: 'scaleY(1)', transformOrigin: 'top', opacity: '1' },
          '70%': { transform: 'scaleY(1)', transformOrigin: 'bottom', opacity: '1' },
          '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom', opacity: '0' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        'slow-pulse': 'slow-pulse 4s ease-in-out infinite',
        'scroll-line': 'scroll-line 2.4s cubic-bezier(0.65, 0, 0.35, 1) infinite',
      },
    },
  },
  plugins: [],
};
