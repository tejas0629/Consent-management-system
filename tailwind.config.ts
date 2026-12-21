import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Keep in sync with the CSS variables in app/globals.css.
        // Hex (not var()) so opacity modifiers like bg-brand-primary/10 work.
        brand: {
          primary: "#6D28D9",
          "primary-2": "#8B5CF6",
          ink: "#1B0B35",
          body: "#4B4160",
          tint: "#F5F1FE",
          surface: "#FFFFFF",
          accent: "#D946A6",
          success: "#16A34A",
          danger: "#DC2626",
          warn: "#D97706",
          border: "#EDE7FA",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "var(--font-devanagari)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(27,11,53,0.04), 0 8px 24px -8px rgba(109,40,217,0.12)",
        lift: "0 2px 4px rgba(27,11,53,0.05), 0 20px 40px -12px rgba(109,40,217,0.22)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, var(--brand-primary) 0%, var(--brand-primary-2) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
