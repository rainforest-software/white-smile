import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef1f9",
          100: "#dce4f3",
          200: "#b9c9e8",
          300: "#8ba5d7",
          400: "#5c7ec3",
          500: "#3d61b3",
          600: "#2e4e9e",
          700: "#253f84",
          800: "#1c3069",
          900: "#14224e",
          950: "#0d1734",
        },
        gold: {
          100: "#faf4e3",
          200: "#f0e3b4",
          300: "#e0c97d",
          400: "#cfae49",
          500: "#c09b3a",
          600: "#a17c20",
          700: "#7c5e10",
        },
        cream: {
          DEFAULT: "#FDFCF8",
          dark: "#F0EBE1",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "var(--font-heebo)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
