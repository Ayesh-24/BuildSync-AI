/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: { 950: "#081426", 900: "#0b1f3a", 800: "#12294d", 700: "#1b3a66", 600: "#27497e" },
        amber: { DEFAULT: "#f59e0b", light: "#fbbf24", soft: "#fff4dd" },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        display: ["Manrope", "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
