/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#E63946',
        deepRed: '#C1121F',
        softBg: '#F8F8F8',
        charcoal: '#171717',
        lightGray: '#EEEEEE',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Syne', 'Sora', '"Space Grotesk"', 'sans-serif'],
        grotesk: ['"Space Grotesk"', 'sans-serif'],
        serifAccent: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        soft: '0 10px 35px -10px rgba(23, 23, 23, 0.08)',
        card: '0 20px 50px -15px rgba(23, 23, 23, 0.1)',
        redGlow: '0 14px 34px -8px rgba(230, 57, 70, 0.35)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(2deg)' },
        },
        ripple: {
          '0%': { transform: 'scale(0)', opacity: '0.45' },
          '100%': { transform: 'scale(4)', opacity: '0' },
        },
      },
      animation: {
        floatSlow: 'floatSlow 6s ease-in-out infinite',
        ripple: 'ripple 600ms linear',
      },
    },
  },
  plugins: [],
};
