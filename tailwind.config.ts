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
        brand: {
          navy: "#142B4A",
          blue: "#2563EB",
          lightBlue: "#3B82F6",
          orange: "#F59E0B",
          darkOrange: "#D97706",
          charcoal: "#1E293B",
          slate: "#64748B",
          offwhite: "#F8FAFC",
          card: "#FFFFFF",
          border: "#E2E8F0",
          success: "#10B981",
          danger: "#EF4444",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      boxShadow: {
        card: "0 2px 10px rgba(20, 43, 74, 0.06)",
        "card-hover": "0 12px 30px rgba(20, 43, 74, 0.12)",
        "brand-glow": "0 0 25px rgba(37, 99, 235, 0.2)",
      },
      borderRadius: {
        xl: "0.75rem",
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
