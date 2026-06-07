/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Legacy (kept for any remaining usage)
        darkindigo: '#021024',
        // New Palette
        teal: {
          primary: '#005E63',
          dark: '#004F54',
          light: '#6FB6B3',
          soft: '#BFE3DE',
        },
        beige: '#E4D4C4',
        card: '#F7F7F5',
        ink: '#2F3437',
        gold: '#E4BC63',
        purple: '#7D6A8F',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        'glow-teal': '0 0 30px 4px rgba(0, 94, 99, 0.25)',
        'glow-gold': '0 0 20px 2px rgba(228, 188, 99, 0.20)',
        'glow-indigo': '0 0 20px 2px rgba(0, 94, 99, 0.15)',
        'glow-violet': '0 0 25px 5px rgba(125, 106, 143, 0.2)',
        'card': '0 4px 24px 0 rgba(47,52,55,0.08)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-in': 'slideIn 0.5s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
