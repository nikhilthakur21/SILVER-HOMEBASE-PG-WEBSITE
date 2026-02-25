import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  "#fdf4ff",
          500: "#d946ef",
          600: "#c026d3",
          700: "#a21caf",
        },
        silver: {
          100: "#f1f5f9",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
        },
      },
      fontFamily: {
        sans:    ["var(--font-inter)"],
        display: ["var(--font-playfair)"],
      },
    },
  },
  plugins: [],
};

export default config;