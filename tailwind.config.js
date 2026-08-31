/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "sans-serif"],
        heading: ["'Outfit'", "sans-serif"],
        mono: ["'Fira Code'", "monospace"],
      },
      colors: {
        brand: {
          dark: "#080c14",
          darkCard: "#0f172a",
          darkBorder: "rgba(255, 255, 255, 0.08)",
          cyan: "#06b6d4",
          blue: "#3b82f6",
          indigo: "#6366f1",
          orange: "#f97316",
          coral: "#fb7185",
        },
        mainColor: "var(--primary-color)",
        secondColor: "var(--second-color)",
        PrimSecColor: "var(--PrimSec)",
        OrangeColor: "var(--orange)",
        textColor: "var(--text-color)",
        textMuted: "var(--text-muted)",
        cardBg: "var(--card-bg)",
        cardBorder: "var(--card-border)",
        btnColor: "var(--btn-color)",
        btnTxTColor: "var(--btn-txt-color)",
      },
      backgroundImage: {
        navyGradient: "var(--root-body)",
        gradient: "var(--gradient)",
        brandGradient: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #6366f1 100%)",
        accentGradient: "linear-gradient(135deg, #f97316 0%, #fb923c 50%, #fb7185 100%)",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(0, 0, 0, 0.2)",
        glowCyan: "0 0 25px -5px rgba(6, 182, 212, 0.3)",
        glowOrange: "0 0 25px -5px rgba(249, 115, 22, 0.3)",
        cardHover: "0 20px 35px -10px rgba(0, 0, 0, 0.35)",
      },
    },
  },
  plugins: [
    require("tailwind-scrollbar"),
  ],
};

