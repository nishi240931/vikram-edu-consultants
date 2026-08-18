import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#E9F0F8",
          100: "#C9D9ED",
          200: "#9FBCE0",
          300: "#6F9CCE",
          400: "#447CB9",
          500: "#1B5693",
          600: "#124072",
          700: "#0C2E53",
          800: "#071C33", // Primary Deep Navy
          900: "#041222",
          950: "#020912",
        },
        gold: {
          50: "#FCF9EE",
          100: "#F7F0D4",
          200: "#EEDFA8",
          300: "#E4CA78",
          400: "#DDB84E",
          500: "#D6A32A", // Premium Gold Accent
          600: "#B8871B",
          700: "#916812",
          800: "#6C4B0C",
          900: "#493106",
        },
        ivory: {
          50: "#FCFBF9",
          100: "#F8F6F1", // Warm Ivory Background
          200: "#F1ECE3",
          300: "#E7DFD1",
          400: "#D7CBBA",
          500: "#C3B39D",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 2px 10px rgba(7, 28, 51, 0.04), 0 1px 3px rgba(7, 28, 51, 0.02)",
        card: "0 10px 30px -5px rgba(7, 28, 51, 0.06), 0 4px 10px -2px rgba(7, 28, 51, 0.03)",
        elevated: "0 20px 40px -10px rgba(7, 28, 51, 0.12), 0 8px 16px -4px rgba(7, 28, 51, 0.04)",
        gold: "0 4px 20px -2px rgba(214, 163, 42, 0.25)",
      },
      animation: {
        "spin-slow": "spin 20s linear infinite",
        "pulse-subtle": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
