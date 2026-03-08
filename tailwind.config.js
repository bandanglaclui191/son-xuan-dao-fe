/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        primary: ["var(--font-primary)", "Be Vietnam Pro", "sans-serif"],
      },
      colors: {
        /* ── Brand / Primary: Nâu đậm ── */
        brand: {
          50: "#fdf8f5",
          100: "#f7eddf",
          200: "#eed9bd",
          300: "#ddb78f",
          400: "#c78d5a",
          500: "#7a3a14",
          600: "#5c2a0b",
          700: "#4A1F08",
          800: "#3a1806",
          900: "#2a1004",
        },
        /* ── Secondary / CTA: Cam ── */
        secondary: {
          DEFAULT: "#F47C20",
          light: "#F9A05A",
          dark: "#E06610",
          50: "#fff7ef",
          100: "#fde8d0",
        },
        /* ── Accent 1: Xanh dương ── */
        accent: {
          DEFAULT: "#4A9AD4",
          light: "#6DB3E4",
          dark: "#2f7fbf",
        },
        /* ── Accent 2: Hồng ── */
        accent2: {
          DEFAULT: "#C02A7A",
          light: "#d94895",
          dark: "#9a1f60",
        },
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "2rem",
          lg: "4rem",
          xl: "5rem",
        },
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
    require("@tailwindcss/forms"),
    require("@tailwindcss/aspect-ratio"),
  ],
};