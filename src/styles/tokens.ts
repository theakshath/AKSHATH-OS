/**
 * Design Tokens for Holographic Developer Portfolio
 * STRICT DESIGN RULES:
 * - Never use purple, pink or violet.
 * - Avoid unnecessary gradients and excessive neon.
 * - Black and deep navy as main backgrounds.
 * - Cyan is the primary holographic accent.
 * - Red is a secondary accent for important highlights.
 * - Silver and white for typography.
 * - Sophisticated glassmorphism and subtle glowing borders.
 */

export const PALETTE = {
  midnightBlack: "#05080D",
  deepNavy: "#102338",
  electricCyan: "#42D9F5",
  neonRed: "#FF303B",
  silver: "#C5D0DA",
  white: "#FFFFFF",
} as const;

export const TOKENS = {
  colors: {
    bg: {
      primary: PALETTE.midnightBlack,
      surface: PALETTE.deepNavy,
      glass: "rgba(5, 8, 13, 0.75)",
      glassOverlay: "rgba(16, 35, 56, 0.45)",
    },
    accent: {
      cyan: PALETTE.electricCyan,
      cyanGlow: "rgba(66, 217, 245, 0.25)",
      cyanDim: "rgba(66, 217, 245, 0.12)",
      red: PALETTE.neonRed,
      redGlow: "rgba(255, 48, 59, 0.25)",
      redDim: "rgba(255, 48, 59, 0.12)",
    },
    text: {
      primary: PALETTE.white,
      secondary: PALETTE.silver,
      muted: "rgba(197, 208, 218, 0.6)",
    },
    border: {
      subtle: "rgba(66, 217, 245, 0.15)",
      active: "rgba(66, 217, 245, 0.45)",
      redSubtle: "rgba(255, 48, 59, 0.25)",
    },
  },
  typography: {
    fonts: {
      display: "Space Grotesk, sans-serif",
      sans: "Inter, sans-serif",
      mono: "JetBrains Mono, monospace",
    },
  },
  transitions: {
    default: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
    fast: "all 0.15s ease-out",
  },
} as const;

