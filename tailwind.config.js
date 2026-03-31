/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        manrope: ['Manrope', 'sans-serif'],
        cabin: ['Cabin', 'sans-serif'],
        instrument: ['"Instrument Serif"', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: '#7b39fc',
        dark: '#2b2344',
      },
      fontSize: {
        '6xl-custom': ['96px', { lineHeight: '1.05' }],
      },
    },
  },
  plugins: [],
}
