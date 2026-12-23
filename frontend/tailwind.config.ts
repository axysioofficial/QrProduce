import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#0F172A",
          card: "#1E293B",
          primary: "#8B5CF6",
          secondary: "#A78BFA",
          text: "#F8FAFC",
          muted: "#94A3B8",
          border: "#334155",
          footer: "#090E1A",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 36px -8px rgba(139, 92, 246, 0.35)",
        card: "0 12px 32px -12px rgba(2, 6, 23, 0.55)",
      },
    },
  },
  plugins: [],
};

export default config;
