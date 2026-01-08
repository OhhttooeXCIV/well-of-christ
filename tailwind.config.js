/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Lora', 'serif'],
        display: ['Cinzel', 'serif'],
      },
      colors: {
        royal: {
          50: '#f8fafc',
          100: '#f1f5f9',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
        gold: {
          400: '#facc15',
          500: '#eab308',
          600: '#ca8a04',
          700: '#a16207',
        }
      },
      backgroundImage: {
        'luxury-dark': 'linear-gradient(to bottom right, #020617, #0f172a, #1e1b4b)',
        'luxury-light': 'linear-gradient(to bottom right, #f8fafc, #f1f5f9, #e2e8f0)',
      }
    },
  },
  plugins: [],
}