/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cyan': {
          400: '#00ffff',
          500: '#00cccc',
        },
        'purple': {
          400: '#ff00ff',
          500: '#cc00cc',
        },
        'emerald': {
          400: '#00ffaa',
          500: '#00cc88',
        }
      },
      animation: {
        // Quantum Animations
        'scan': 'scan 2s linear infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 3s linear infinite',
        'spin-reverse': 'spin-reverse 2s linear infinite',
        'matrix-rain': 'matrix-rain 5s linear infinite',
        'matrix-char': 'matrix-char 0.5s linear infinite',
        'neural-flow': 'neural-flow 3s linear infinite',
        'beam': 'beam 1.5s ease-in-out infinite',
        'quantum-transmission': 'quantum-transmission 2s linear infinite',
        'cosmic-float': 'cosmic-float 30s linear infinite',
        'scroll': 'scroll 2s ease-in-out infinite',
      },
      keyframes: {
        'scan': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        'pulse-glow': {
          '0%, 100%': { 
            opacity: '0.8',
            filter: 'brightness(1) drop-shadow(0 0 20px currentColor)'
          },
          '50%': { 
            opacity: '1',
            filter: 'brightness(1.5) drop-shadow(0 0 40px currentColor)'
          },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-20px) rotate(5deg)' },
          '66%': { transform: 'translateY(10px) rotate(-5deg)' },
        },
        'spin-reverse': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(-360deg)' },
        },
        'matrix-rain': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        'matrix-char': {
          '0%, 90%': { opacity: '0' },
          '10%, 80%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        'neural-flow': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        'beam': {
          '0%, 100%': { transform: 'translateY(-100%)', opacity: '0' },
          '50%': { transform: 'translateY(100%)', opacity: '1' },
        },
        'quantum-transmission': {
          '0%': { transform: 'translateY(-100%) rotate(0deg)' },
          '100%': { transform: 'translateY(100vh) rotate(360deg)' },
        },
        'cosmic-float': {
          '0%, 100%': { transform: 'translate(0, 0) rotate(0deg)' },
          '25%': { transform: 'translate(10px, -10px) rotate(90deg)' },
          '50%': { transform: 'translate(0, 20px) rotate(180deg)' },
          '75%': { transform: 'translate(-10px, -10px) rotate(270deg)' },
        },
        'scroll': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(10px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}