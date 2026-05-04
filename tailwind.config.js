/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: { 
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        coinbase: {
          blue: '#0052FF',
          blueHover: '#0045D8',
          dark: '#0A0B0D',
          light: '#FFFFFF',
          gray: '#5B616E',
          border: '#EEF0F3',
          bg: '#F5F8FF',
          green: '#098551',
          red: '#CF2030'
        }
      }
    },
  },
  plugins: [],
}
