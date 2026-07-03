import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        blueprint: {
          950: "#0E2038",
          900: "#12294A",
          800: "#16324F", // primary background
          700: "#1D3F63",
          600: "#2A5680",
          line: "#7FA6C9", // faint linework
          paper: "#DCE8F5", // near-white ink
        },
        brass: {
          DEFAULT: "#C9A227",
          bright: "#E4C767",
          dim: "#8C7420",
        },
      },
      fontFamily: {
        mono: [
          "'IBM Plex Mono'",
          "'JetBrains Mono'",
          "ui-monospace",
          "'SFMono-Regular'",
          "Menlo",
          "Consolas",
          "monospace",
        ],
        sans: [
          "'Inter'",
          "'Segoe UI'",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(127,166,201,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(127,166,201,0.08) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "24px 24px",
      },
    },
  },
  plugins: [],
};
export default config;
