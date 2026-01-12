/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: "#d5defd",
        secondary: "#f0cbd7",
        surface: "#dbe6db",
        muted: "#bbbbbb",
        subtle: "#aaaaaa",
      },
    },
  },
  plugins: [],
}