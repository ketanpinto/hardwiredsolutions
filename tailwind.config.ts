import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        clash: ["Clash Display", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      colors: {
        obsidian: "#0A0A0C",
        "obsidian-light": "#12121A",
        "obsidian-lighter": "#1A1A24",
        cyan: {
          DEFAULT: "#00F0FF",
          50: "#E0FFFE",
          100: "#B3FFFE",
          200: "#80FFFD",
          300: "#4DFFFD",
          400: "#1AFFFC",
          500: "#00F0FF",
          600: "#00C4D4",
          700: "#0098A8",
          800: "#006C7D",
          900: "#004051",
          glow: "rgba(0, 240, 255, 0.5)",
        },
        silver: {
          DEFAULT: "#8A8D93",
          light: "#E0E0E0",
        },
        surface: {
          50: "#0E0E14",
          100: "#141420",
          200: "#1C1C2E",
          300: "#24243A",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        glow: "0 0 20px -5px rgba(0, 240, 255, 0.4)",
        "glow-lg": "0 0 40px -10px rgba(0, 240, 255, 0.5)",
        "glow-xl": "0 0 60px -15px rgba(0, 240, 255, 0.6)",
        "surface": "inset 0 1px 0 0 rgba(255, 255, 255, 0.03), 0 1px 2px 0 rgba(0, 0, 0, 0.5)",
        "card-hover": "0 20px 50px -20px rgba(0, 240, 255, 0.15), inset 0 1px 0 0 rgba(255,255,255,0.05)",
        "neon": "0 0 5px rgba(0,240,255,0.4), 0 0 20px rgba(0,240,255,0.2), 0 0 40px rgba(0,240,255,0.1)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "mesh-dark": "radial-gradient(ellipse at 50% 0%, rgba(0,240,255,0.08) 0%, #0A0A0C 60%)",
        "glass-gradient": "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 20px -5px rgba(0,240,255,0.3)" },
          "50%": { boxShadow: "0 0 30px -5px rgba(0,240,255,0.6)" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "draw-check": {
          "0%": { strokeDashoffset: "100" },
          "100%": { strokeDashoffset: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-up": "fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fade-in 0.6s ease forwards",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "spin-slow": "spin-slow 20s linear infinite",
        "draw-check": "draw-check 0.5s ease forwards 0.2s",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
