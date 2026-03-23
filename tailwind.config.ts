import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        vault:   { DEFAULT: "#00FFB2", dark: "#00CC8E", muted: "#00FFB220" },
        hedera:  { DEFAULT: "#8259EF", dark: "#5E36C9", muted: "#8259EF20" },
        risk:    { low: "#00FFB2", mid: "#F59E0B", high: "#EF4444" },
        surface: { 1: "#0A0B0F", 2: "#111318", 3: "#1A1D26", 4: "#232735" },
        border:  { DEFAULT: "#2A2D3A", bright: "#3D4155" },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        mono:    ["'JetBrains Mono'", "monospace"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4,0,0.6,1) infinite",
        "glow":       "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        glow: {
          from: { boxShadow: "0 0 5px #00FFB240" },
          to:   { boxShadow: "0 0 20px #00FFB280, 0 0 40px #00FFB240" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
