import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair: ["var(--font-playfair)", "serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-text)",
          hover: "#2D2D2B",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--accent-text)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        price: "#0F5E3E",
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.06)",
        "card-hover": "0 8px 24px rgba(0,0,0,0.10)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      keyframes: {
        "cart-pulse": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.25)" },
        },
        "cart-item-exit": {
          "0%": { opacity: "1", transform: "translateX(0)", maxHeight: "200px" },
          "100%": { opacity: "0", transform: "translateX(-16px)", maxHeight: "0" },
        },
        "cart-remove-shake": {
          "0%, 100%": { transform: "translateX(0)" },
          "25%": { transform: "translateX(-3px)" },
          "75%": { transform: "translateX(3px)" },
        },
        "checkmark-circle": {
          "0%": { strokeDashoffset: "166", opacity: "0" },
          "20%": { opacity: "1" },
          "100%": { strokeDashoffset: "0" },
        },
        "checkmark-stroke": {
          "0%": { strokeDashoffset: "48" },
          "100%": { strokeDashoffset: "0" },
        },
      },
      animation: {
        "cart-pulse": "cart-pulse 500ms ease-in-out",
        "cart-item-exit": "cart-item-exit 300ms ease-out forwards",
        "cart-remove-shake": "cart-remove-shake 400ms ease-in-out",
        "checkmark-circle": "checkmark-circle 600ms ease-out forwards",
        "checkmark-stroke": "checkmark-stroke 400ms 450ms ease-out forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
