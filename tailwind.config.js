/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // <-- Bagian ini wajib ada agar file di dalam folder src terbaca
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}