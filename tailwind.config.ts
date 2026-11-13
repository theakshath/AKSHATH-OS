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
          DEFAULT: "#030708", // Pitch Cyber Void
          midnight: "#030708",
          navy: "#081216",     // Deep Matrix Obsidian Slate
          surface: "rgba(8, 18, 22, 0.45)",
          surfaceHover: "rgba(8, 18, 22, 0.7)",
        },
        accent: {
          cyan: {
            DEFAULT: "#00FF88", // Cyber Neon Emerald Green from reference
            glow: "rgba(0, 255, 136, 0.3)",
            dim: "rgba(0, 255, 136, 0.12)",
            border: "rgba(0, 255, 136, 0.3)",
          },
          emerald: {
            DEFAULT: "#00FF88",
            glow: "rgba(0, 255, 136, 0.3)",
            dim: "rgba(0, 255, 136, 0.12)",
            border: "rgba(0, 255, 136, 0.3)",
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
          border: "rgba(0, 255, 136, 0.18)",
          borderHover: "rgba(0, 255, 136, 0.5)",
          bg: "rgba(3, 7, 8, 0.8)",
          highlight: "rgba(255, 255, 255, 0.05)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-space-grotesk)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      boxShadow: {
        "holo-cyan": "0 0 20px -3px rgba(0, 255, 136, 0.35)",
        "holo-cyan-lg": "0 0 35px -2px rgba(0, 255, 136, 0.45)",
        "holo-red": "0 0 20px -3px rgba(255, 48, 59, 0.3)",
        "holo-card": "0 10px 30px -10px rgba(3, 7, 8, 0.95), 0 0 0 1px rgba(0, 255, 136, 0.15)",
        "holo-card-hover": "0 15px 35px -10px rgba(3, 7, 8, 0.98), 0 0 0 1px rgba(0, 255, 136, 0.45), 0 0 25px -5px rgba(0, 255, 136, 0.25)",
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

