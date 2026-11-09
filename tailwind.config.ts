import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: "#05080D", // Midnight Black
          midnight: "#05080D",
          navy: "#102338",     // Deep Navy
          surface: "rgba(16, 35, 56, 0.4)",
          surfaceHover: "rgba(16, 35, 56, 0.65)",
        },
        accent: {
          cyan: {
            DEFAULT: "#42D9F5", // Electric Cyan
            glow: "rgba(66, 217, 245, 0.25)",
            dim: "rgba(66, 217, 245, 0.12)",
            border: "rgba(66, 217, 245, 0.3)",
          },
          red: {
            DEFAULT: "#FF303B", // Neon Red
            glow: "rgba(255, 48, 59, 0.25)",
            dim: "rgba(255, 48, 59, 0.12)",
            border: "rgba(255, 48, 59, 0.35)",
          },
        },
        typography: {
          primary: "#FFFFFF",   // White
          secondary: "#C5D0DA", // Silver
          muted: "rgba(197, 208, 218, 0.6)",
        },
        glass: {
          border: "rgba(66, 217, 245, 0.15)",
          borderHover: "rgba(66, 217, 245, 0.4)",
          bg: "rgba(5, 8, 13, 0.75)",
          highlight: "rgba(255, 255, 255, 0.04)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-space-grotesk)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      boxShadow: {
        "holo-cyan": "0 0 20px -3px rgba(66, 217, 245, 0.25)",
        "holo-cyan-lg": "0 0 35px -2px rgba(66, 217, 245, 0.35)",
        "holo-red": "0 0 20px -3px rgba(255, 48, 59, 0.3)",
        "holo-card": "0 10px 30px -10px rgba(5, 8, 13, 0.9), 0 0 0 1px rgba(66, 217, 245, 0.12)",
        "holo-card-hover": "0 15px 35px -10px rgba(5, 8, 13, 0.95), 0 0 0 1px rgba(66, 217, 245, 0.35), 0 0 25px -5px rgba(66, 217, 245, 0.2)",
      },
      animation: {
        "pulse-subtle": "pulseSubtle 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "grid-drift": "gridDrift 20s linear infinite",
      },
      keyframes: {
        pulseSubtle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.65" },
        },
        gridDrift: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "40px 40px" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;

