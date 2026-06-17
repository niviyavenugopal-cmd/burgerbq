/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        char: {
          950: '#0b0807',
          900: '#120d0b',
          800: '#1c1411',
          700: '#2a1d18',
        },
        flame: {
          400: '#ffb84d',
          500: '#ff8a1e',
          600: '#ff6b1a',
          700: '#ff3b30',
        },
        cheese: '#ffc934',
        neon: '#ff5e1a',
      },
      fontFamily: {
        display: ['"Anton"', '"Oswald"', 'sans-serif'],
        heading: ['"Oswald"', 'sans-serif'],
        body: ['"Poppins"', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 12px rgba(255, 138, 30, 0.55), 0 0 32px rgba(255, 91, 26, 0.35)',
        glowLg: '0 0 24px rgba(255, 138, 30, 0.6), 0 0 60px rgba(255, 59, 48, 0.35)',
        card: '0 8px 32px rgba(0,0,0,0.45)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(-1deg)' },
          '50%': { transform: 'translateY(-18px) rotate(1deg)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1', filter: 'brightness(1)' },
          '45%': { opacity: '0.92', filter: 'brightness(1.08)' },
          '50%': { opacity: '0.7', filter: 'brightness(0.85)' },
          '55%': { opacity: '1', filter: 'brightness(1.05)' },
        },
        steam: {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '0' },
          '20%': { opacity: '0.5' },
          '100%': { transform: 'translateY(-160px) scale(1.6)', opacity: '0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 12px rgba(255,138,30,0.5), 0 0 28px rgba(255,59,48,0.3)' },
          '50%': { boxShadow: '0 0 22px rgba(255,201,52,0.75), 0 0 48px rgba(255,91,26,0.5)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        flicker: 'flicker 3.2s linear infinite',
        steam: 'steam 4s ease-in infinite',
        fadeUp: 'fadeUp 0.8s ease-out forwards',
        pulseGlow: 'pulseGlow 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
