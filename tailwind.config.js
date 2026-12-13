/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F1ECE4',
        paper: '#F8F5EF',
        forest: { DEFAULT: '#1E3A32', deep: '#16302A', 2: '#4B5F57', 3: '#7A8A83' },
        clay: { DEFAULT: '#B0543F', dark: '#97442F' },
        sand: '#D8C6A6',
      },
      fontFamily: {
        serif: ['"Libre Caslon Condensed"', 'Georgia', 'serif'],
        sans: ['"Figtree Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
