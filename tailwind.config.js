/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // allow manual dark mode toggling by adding 'dark' class to <html>
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f9ff',
          100: '#e6f2ff',
          400: '#2d8ee5',
          500: '#1a7dd6',
          600: '#1067b3',
          700: '#0b4d85',
        },
      },
    },
  },
  plugins: [],
};
