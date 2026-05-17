/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0B4D2C',
        mint: '#DDEEDD',
        softgreen: '#CFE3CF',
        accent: '#F47C2C',
        textdark: '#083B26',
        textsec: '#4F5B52',
      },
    },
  },
  plugins: [],
}
