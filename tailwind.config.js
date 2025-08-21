
module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6366f1', // indigo‑500
        secondary: '#8b5cf6', // violet‑500
      },
      animation: {
        // custom animation used for the hero background
        'gradient-x': 'gradient-x 8s ease infinite',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
        fall: {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '100%': { transform: 'translateY(300px)', opacity: '0' },
        },
      },
      animation: {
        fall: 'fall 2s linear forwards',
      },
    },
  },
  plugins: [],
};