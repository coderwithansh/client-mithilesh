/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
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
        editorial: ["Georgia", "serif"],
      },
      letterSpacing: {
        "widest-plus": "0.22em",
      },
    },
  },
  plugins: [],
};