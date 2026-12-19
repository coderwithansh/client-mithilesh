/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#f2f0eb",
        ink: "#171715",
        muted: "#77756f",
        line: "#d7d4cc",
        lime: "#d6ff3f",
      },
      fontFamily: {
        editorial: ["MADE SAONARA", "serif"],
        nature: ["ZTNature", "sans-serif"],
      },
      letterSpacing: {
        "widest-plus": "0.22em",
      },
    },
  },
  plugins: [],
};