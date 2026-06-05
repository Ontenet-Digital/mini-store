import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['"Playfair Display"', "serif"],
        inter: ["Inter", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      colors: {
        price: "#0F5E3E",
        accent: "#1C1C1A",
        "accent-hover": "#2D2D2B",
        "bg-base": "#FAFAF8",
        "bg-surface": "#FFFFFF",
        "bg-muted": "#F4F4F1",
        border: "#E8E8E4",
        "text-primary": "#1A1A18",
        "text-secondary": "#6B6B68",
        "text-muted": "#A8A8A5",
        "badge-bg": "#F0FDF4",
        "badge-text": "#166534",
        "stripe-blue": "#635BFF",
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.06)",
        "card-hover": "0 8px 24px rgba(0,0,0,0.10)",
        subtle: "0 1px 8px rgba(0,0,0,0.06)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      maxWidth: {
        content: "1200px",
      },
      keyframes: {
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "draw-circle": {
          "0%": { "stroke-dashoffset": "200" },
          "100%": { "stroke-dashoffset": "0" },
        },
        "draw-check": {
          "0%": { "stroke-dashoffset": "100" },
          "100%": { "stroke-dashoffset": "0" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-700px 0" },
          "100%": { backgroundPosition: "700px 0" },
        },
        "bounce-badge": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.3)" },
        },
      },
      animation: {
        "slide-up": "slide-up 0.3s ease-out forwards",
        "fade-in": "fade-in 0.4s ease-out forwards",
        "scale-in": "scale-in 0.3s ease-out forwards",
        "draw-circle": "draw-circle 0.6s ease-out forwards",
        "draw-check": "draw-check 0.4s ease-out 0.5s forwards",
        "bounce-badge": "bounce-badge 0.4s ease-out",
      },
    },
  },
  plugins: [],
};
export default config;
