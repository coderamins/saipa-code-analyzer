/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        saipaOrange: "#f47b20",
        background: "#f5f6fa",
      },
      fontFamily: {
        sans: ["'Vazirmatn'", "sans-serif"],
      },
    },
  },
  plugins: [],
}
