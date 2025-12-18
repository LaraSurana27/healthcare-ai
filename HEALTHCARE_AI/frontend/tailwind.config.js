/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',

  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: {
          light: '#5eead4', // teal-300
          DEFAULT: '#0d9488', // teal-600
          dark: '#2dd4bf', // teal-400
        },
        accent: {
          light: '#a5b4fc', // indigo-300
          DEFAULT: '#6366f1', // indigo-500
          dark: '#818cf8', // indigo-400
        },
        success: '#22c55e',
        warning: '#f59e0b',
        danger: '#ef4444',
      },

      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,0.08)',
        strong: '0 20px 40px rgba(0,0,0,0.12)',
        glow: '0 0 0 3px rgba(13,148,136,0.2)',
      },

      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },

      keyframes: {
        'fade-slide': {
          '0%': { opacity: 0, transform: 'translateY(12px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.6 },
        },
        'scale-in': {
          '0%': { transform: 'scale(0.95)', opacity: 0 },
          '100%': { transform: 'scale(1)', opacity: 1 },
        },
      },

      animation: {
        'fade-slide': 'fade-slide 0.5s ease-out forwards',
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
        'scale-in': 'scale-in 0.25s ease-out forwards',
      },

      backdropBlur: {
        xs: '2px',
      },
    },
  },

  plugins: [],
};
