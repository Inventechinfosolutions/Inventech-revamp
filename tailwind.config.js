/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#02040a",
          900: "#040914",
          850: "#081026",
          800: "#0f172a",
        },
        cyber: {
          cyan: "#00f0ff",
          blue: "#38bdf8",
          cobalt: "#2563eb",
          violet: "#8b5cf6",
          emerald: "#10b981",
        },
        blue: {
          500: "#3b82f6",
        },
        cyan: {
          400: "#22d3ee",
          500: "#06b6d4",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "Inter", "sans-serif"],
        display: ["Outfit", "'Plus Jakarta Sans'", "sans-serif"],
        mono: ["'Space Grotesk'", "monospace"],
      },
      boxShadow: {
        "cyan-glow": "0 0 35px -5px rgba(0, 240, 255, 0.3)",
        "blue-glow": "0 0 35px -5px rgba(59, 130, 246, 0.3)",
        "glass-card": "0 8px 32px 0 rgba(0, 0, 0, 0.45)",
      },
    },
  },
  plugins: [],
};
