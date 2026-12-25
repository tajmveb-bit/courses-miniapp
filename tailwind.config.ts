import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      // Cipher palette: black and gold. The token names stay from the earlier light theme so every
      // page picks the new look up without renaming: cream = page background, ink = text,
      // beige = the gold accent (beige-light is a translucent gold tint).
      colors: {
        cream: "#0e0c09",
        beige: {
          light: "rgb(255 216 140 / 0.13)",
          DEFAULT: "#ffd88c",
          dark: "#ffd88c",
        },
        ink: {
          DEFAULT: "#fdf6e9",
          soft: "#d2c3a6",
        },
        gold: {
          DEFAULT: "#ffd88c",
          deep: "#241503",
        },
      },
      fontFamily: {
        sans: [
          "'Manrope'",
          "-apple-system",
          "BlinkMacSystemFont",
          "'Segoe UI'",
          "sans-serif",
        ],
        serif: ["'Cormorant Garamond'", "Georgia", "serif"],
      },
      borderRadius: {
        "3xl": "1.75rem",
        "4xl": "2.25rem",
        "5xl": "2.75rem",
      },
      boxShadow: {
        soft: "inset 0 0 0 1px rgba(226,211,181,.17), inset 0 1px rgba(255,255,255,.12), 0 16px 40px rgba(6,5,4,.35)",
        card: "inset 0 0 0 1px rgba(226,211,181,.17), inset 0 1px rgba(255,255,255,.12), 0 12px 30px rgba(6,5,4,.3)",
        lifted: "inset 0 0 0 1px rgba(226,211,181,.17), inset 0 1px rgba(255,255,255,.2), 0 16px 50px rgba(3,3,2,.75)",
        button: "0 10px 34px rgba(243,214,150,.22), inset 0 1px #fff",
      },
      spacing: {
        "safe-b": "env(safe-area-inset-bottom)",
        "safe-t": "env(safe-area-inset-top)",
      },
      animation: {
        "fade-up": "fadeUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fadeIn 0.4s ease forwards",
        "scale-in": "scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "sheet-up": "sheetUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        sheetUp: {
          "0%": { transform: "translateY(100%)" },
          "100%": { transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
