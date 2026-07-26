/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1600px" },
    },
    extend: {
      colors: {
        orbit: {
          bg: "#05060F",
          panel: "#0A0B1E",
          panel2: "#121433",
          line: "rgba(255,255,255,0.10)",
          line2: "rgba(255,255,255,0.18)",
          text: "#E7E9FF",
          muted: "#8D92C7",
          indigo: "#5B5CFF",
          violet: "#8B5CF6",
          cyan: "#22D3EE",
          neon: "#00F5FF",
          pink: "#F472B6",
          amber: "#FBBF24",
          emerald: "#34D399",
          rose: "#FB7185",
        },
      },
      fontFamily: {
        display: ["Boska", "Playfair Display", "Georgia", "serif"],
        sans: ["Satoshi", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(139,92,246,0.35), 0 12px 40px -12px rgba(91,92,255,0.55)",
        "glow-cyan": "0 0 0 1px rgba(34,211,238,0.4), 0 10px 40px -12px rgba(0,245,255,0.45)",
        soft: "0 20px 60px -20px rgba(5,6,15,0.8)",
      },
      backgroundImage: {
        "grad-primary": "linear-gradient(135deg,#5B5CFF 0%,#8B5CF6 55%,#22D3EE 100%)",
        "grad-violet": "linear-gradient(135deg,#8B5CF6 0%,#5B5CFF 100%)",
        "grad-cyan": "linear-gradient(135deg,#00F5FF 0%,#5B5CFF 100%)",
        "mesh-1":
          "radial-gradient(60% 50% at 10% 0%, rgba(91,92,255,0.35) 0%, transparent 60%), radial-gradient(50% 60% at 90% 10%, rgba(139,92,246,0.28) 0%, transparent 60%), radial-gradient(80% 70% at 50% 100%, rgba(34,211,238,0.18) 0%, transparent 60%)",
        "mesh-2":
          "radial-gradient(50% 40% at 20% 20%, rgba(244,114,182,0.18) 0%, transparent 60%), radial-gradient(50% 50% at 80% 80%, rgba(0,245,255,0.18) 0%, transparent 60%)",
      },
      keyframes: {
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        "float-slow": {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseDot: {
          "0%,100%": { boxShadow: "0 0 0 0 rgba(0,245,255,0.7)" },
          "50%": { boxShadow: "0 0 0 8px rgba(0,245,255,0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        gridMove: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "40px 40px" },
        },
      },
      animation: {
        "spin-slow": "spin-slow 28s linear infinite",
        "float-slow": "float-slow 6s ease-in-out infinite",
        "pulse-dot": "pulseDot 2s ease-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "grid-move": "gridMove 10s linear infinite",
      },
      backdropBlur: { xs: "2px" },
    },
  },
  plugins: [],
};
