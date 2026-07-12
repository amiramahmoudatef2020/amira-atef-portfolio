/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#f3f2f2",
        surface: "#eae9e9",
        ink: "#201e1d",
        accent: {
          DEFAULT: "#ec3013",
          100: "#fff2ef",
          700: "#ae1800",
          800: "#7c1405",
        },
        divider: "rgba(32,30,29,0.4)",
        neutral: {
          100: "#f8f4f4",
          400: "#bab6b6",
          800: "#444141",
        },
      },
      fontFamily: {
        archivo: ['"Archivo"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        md: "0 3px 10px rgba(45,43,43,0.16)",
      },
      maxWidth: {
        wrap: "1120px",
      },
    },
  },
  plugins: [],
};
