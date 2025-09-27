/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        hueso: "#f6f3ea",
        crema: "#fffdf7",
        verde: {
          50: "#e6f3ea",
          100: "#d7f0e0",
          200: "#bfe6cc",
          300: "#a6dbb7",
          400: "#8ccd9f",
          500: "#6bbf80",
          600: "#57ab6d",
          700: "#4b925d",
        },
      },
    },
  },
  plugins: [],
}
