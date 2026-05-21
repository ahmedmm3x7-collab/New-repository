/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFBF7',
          100: '#FFF5EB',
          200: '#FFE8D6',
          300: '#FFD4B3',
          400: '#FFB380',
        },
        nude: {
          50: '#FAF0E6',
          100: '#F5E6D3',
          200: '#E8D5C0',
          300: '#D4B896',
          400: '#C4A882',
          500: '#B8956A',
        },
        rose: {
          50: '#FFF0F3',
          100: '#FFE0E6',
          200: '#FFC2D1',
          300: '#FF9EB5',
          400: '#FF7A9A',
          500: '#FF5C85',
        },
        luxury: {
          black: '#1A1A1A',
          dark: '#2D2D2D',
          gray: '#8A8A8A',
          light: '#F8F6F4',
          white: '#FFFFFF',
          gold: '#C9A96E',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.4s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backgroundImage: {
        'gradient-luxury': 'linear-gradient(135deg, #FFFBF7 0%, #FFF5EB 50%, #FAF0E6 100%)',
        'gradient-hero': 'linear-gradient(180deg, rgba(255,251,247,0) 0%, rgba(255,251,247,1) 100%)',
        'shimmer': 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
      },
    },
  },
  plugins: [],
}