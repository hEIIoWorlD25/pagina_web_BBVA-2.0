/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bbva-dark': '#003366',
        'bbva-navy': '#072146',
        'bbva-blue': '#0052cc',
        'bbva-light-blue': '#004481',
        'teal-bbva': '#17a2b8',
      },
      fontFamily: {
        'serif': ['Georgia', 'serif'],
      },
      spacing: {
        '128': '32rem',
      }
    },
  },
  plugins: [],
}
