/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        emeraldAccent: '#4EE1A0',
        emeraldAccessible: '#0E9F6E',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(78, 225, 160, 0.25)',
      },
    },
  },
  plugins: [],
};
