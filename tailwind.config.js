/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        jakarta: ['"Plus Jakarta Sans"', "sans-serif"],
      },
      boxShadow: {
        'violet-glow': '0 0 20px rgba(124, 58, 237, 0.4)',
        'violet-large': '0 0 50px rgba(124, 58, 237, 0.2)',
        'violet-soft': '0 0 15px rgba(124, 58, 237, 0.3)',
        'violet-vivid': '0 0 30px rgba(124, 58, 237, 0.3)',
        'black-glow': '0 0 50px rgba(0, 0, 0, 0.5)',
      },
      dropShadow: {
        'white-glow': '0 0 30px rgba(255, 255, 255, 0.2)',
      }
    },
  },
  plugins: [],
}