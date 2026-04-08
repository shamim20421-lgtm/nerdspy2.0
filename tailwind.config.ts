import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#FF9900",
          foreground: "#0F172A",
        },
        ink: "#0F172A",
        navy: "#1E293B",
        slateRich: "#334155",
        soft: "#F8FAFC",
        success: "#16A34A",
        warning: "#F59E0B",
        danger: "#DC2626",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255, 153, 0, 0.18), 0 16px 60px rgba(15, 23, 42, 0.16)",
        soft: "0 20px 60px rgba(15, 23, 42, 0.10)",
        panel: "0 12px 30px rgba(15, 23, 42, 0.08)",
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top, rgba(255,153,0,0.18), transparent 30%), linear-gradient(180deg, rgba(15,23,42,1) 0%, rgba(15,23,42,0.96) 48%, rgba(248,250,252,1) 100%)",
        "panel-glow":
          "linear-gradient(135deg, rgba(255,153,0,0.18) 0%, rgba(255,255,255,0.94) 38%, rgba(248,250,252,1) 100%)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulseRing: {
          "0%": { opacity: "0.4", transform: "scale(0.92)" },
          "100%": { opacity: "0", transform: "scale(1.08)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        pulseRing: "pulseRing 1.6s ease-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
