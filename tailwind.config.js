/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: { DEFAULT: '#0B0E14', 2: '#121722', 3: '#1A2030', 4: '#2A3142' },
        lamp: { DEFAULT: '#FFB547', glow: '#FFD58A', deep: '#E8952A' },
        cream: '#F4EFE6',
        haze: { DEFAULT: '#A3A9B5', 2: '#6E7584' },
        leaf: '#7BD389',
      },
      fontFamily: {
        serif: ['"Young Serif"', 'Georgia', 'serif'],
        sans: ['"Figtree Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
