/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#101D32",
          hover: "#192A47",
        },
        ivory: "#F8F6F0",
        gold: "#B99A62",
        surface: {
          white: "#FFFFFF",
          light: "#F3F1EB",
        },
        ink: {
          primary: "#252B35",
          secondary: "#737984",
        },
        border: {
          light: "#E8E5DD",
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', "Georgia", "serif"],
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 2px 12px rgba(16, 29, 50, 0.04)",
        elevated: "0 10px 30px rgba(16, 29, 50, 0.07)",
      },
    },
  },
  plugins: [],
};
