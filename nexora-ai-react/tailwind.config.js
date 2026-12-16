/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: {
    colors: { ink: "#101827", lime: "#B8D96D", paper: "#F5F4EE" },
    fontFamily: { sans: ["DM Sans", "sans-serif"], display: ["Manrope", "sans-serif"], arabic: ["Tajawal", "sans-serif"] },
    boxShadow: { soft: "0 18px 55px rgba(16,24,39,.10)" }
  }},
  plugins: []
};