/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        leaf: {
          50: "#EEF5E9",
          100: "#DCEBD3",
          700: "#1A6932",
          900: "#124F20",
        },
        soil: {
          100: "#EFE9E4",
          200: "#DDD3CA",
          400: "#8C7767",
          600: "#65503F",
          800: "#432A1A",
          900: "#2B1D14",
        },
        turmeric: {
          100: "#FBEBC0",
          500: "#E9A800",
        },
      },
      fontFamily: {
        sans: ["Mukta", "system-ui", "sans-serif"],
        display: ["Rozha One", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
