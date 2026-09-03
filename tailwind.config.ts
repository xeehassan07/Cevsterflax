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
        base: "#F7F8FA",
        surface: "#FFFFFF",
        "surface-2": "#F1F3F5",
        line: "#E6E9EE",
        "line-strong": "#D5DAE2",
        brand: {
          DEFAULT: "#013F9F",
          hover: "#0A4FC4",
        },
        danger: "#E13D3D",
        ink: {
          DEFAULT: "#0B0F19",
          muted: "#5A6472",
          faint: "#8A93A3",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-geist-sans)",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
        mono: [
          "var(--font-geist-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "monospace",
        ],
      },
      fontSize: {
        display: [
          "clamp(2.5rem, 1.6rem + 4vw, 3.75rem)",
          { lineHeight: "1.06", letterSpacing: "-0.02em", fontWeight: "600" },
        ],
        h2: [
          "clamp(1.75rem, 1.4rem + 1.6vw, 2.5rem)",
          { lineHeight: "1.15", letterSpacing: "-0.02em", fontWeight: "600" },
        ],
        h3: [
          "1.25rem",
          { lineHeight: "1.35", letterSpacing: "-0.01em", fontWeight: "600" },
        ],
        body: ["1rem", { lineHeight: "1.65", fontWeight: "400" }],
        small: ["0.875rem", { lineHeight: "1.5", fontWeight: "400" }],
      },
      borderRadius: {
        card: "16px",
        control: "10px",
      },
      maxWidth: {
        page: "1200px",
      },
      letterSpacing: {
        heading: "-0.02em",
      },
      boxShadow: {
        card: "0 24px 48px -24px rgba(15, 23, 42, 0.12)",
        "card-lg": "0 32px 64px -24px rgba(15, 23, 42, 0.16)",
        glow: "0 0 90px rgba(1, 63, 159, 0.16)",
        "glow-sm": "0 0 40px rgba(1, 63, 159, 0.2)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-dot": "pulse-dot 1.8s ease-in-out infinite",
        shimmer: "shimmer 8s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
