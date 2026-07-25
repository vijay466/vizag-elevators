import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        shaft: {
          DEFAULT: "#050505",
          panel: "#0B0E14",
          raised: "#111827",
          line: "#1E2530",
        },
        steel: {
          100: "#E7EBF0",
          300: "#AEB9C7",
          500: "#8B96A5",
          700: "#5C6472",
          900: "#2B3038",
        },
        brass: {
          DEFAULT: "#C9A227",
          light: "#E4C466",
          dim: "#7A6421",
        },
        signal: {
          DEFAULT: "#33D6FF",
          soft: "#8FEBFF",
          dim: "#0E5A6E",
        },
        ivory: "#F4F1E9",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      backgroundImage: {
        "brushed-steel":
          "linear-gradient(180deg, rgba(139,150,165,0.08) 0%, rgba(139,150,165,0.02) 50%, rgba(139,150,165,0.08) 100%)",
        "gold-line": "linear-gradient(90deg, transparent, #C9A227, transparent)",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
        rise: {
          "0%": { transform: "translateY(12px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        cable: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "0 40px" },
        },
      },
      animation: {
        blink: "blink 1.6s ease-in-out infinite",
        rise: "rise 0.7s cubic-bezier(0.16,1,0.3,1) both",
        cable: "cable 1s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
