import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0A2A5C",
          50: "#EEF3FB",
          100: "#D8E3F5",
          200: "#AFC6EA",
          300: "#7FA3DB",
          400: "#4A7AC7",
          500: "#1F54A3",
          600: "#123E82",
          700: "#0A2A5C",
          800: "#071F45",
          900: "#04142E",
          950: "#020B1B",
        },
        brown: {
          DEFAULT: "#8B5E3C",
          50: "#FAF6F2",
          100: "#F1E7DC",
          200: "#E0C9B2",
          300: "#CBA786",
          400: "#B08968",
          500: "#8B5E3C",
          600: "#744C2F",
          700: "#5C3B24",
          800: "#432A1A",
          900: "#2B1B10",
        },
        cream: "#FAF7F2",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      keyframes: {
        "pulse-ring": {
          "0%": { transform: "scale(1)", opacity: "0.6" },
          "100%": { transform: "scale(1.7)", opacity: "0" },
        },
      },
      animation: {
        "pulse-ring": "pulse-ring 1.8s cubic-bezier(0.2, 0.6, 0.4, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
