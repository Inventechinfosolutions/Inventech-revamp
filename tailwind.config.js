/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Hostinger-inspired black + blue trial
        navy: {
          950: "#000000",
          900: "#101011",
          850: "#18181a",
          800: "#222225",
        },
        cyber: {
          cyan: "#7b66ff",
          blue: "#673de6",
          cobalt: "#471ea7",
          violet: "#9d99ff",
          emerald: "#10b981",
        },
        blue: {
          400: "#7b66ff",
          500: "#673de6",
          600: "#471ea7",
        },
        cyan: {
          300: "#bcbdff",
          400: "#9d99ff",
          500: "#7b66ff",
          600: "#673de6",
          700: "#471ea7",
          950: "#110c29",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "Inter", "sans-serif"],
        display: ["Outfit", "'Plus Jakarta Sans'", "sans-serif"],
        mono: ["'Space Grotesk'", "monospace"],
      },
      boxShadow: {
        "cyan-glow": "0 0 35px -5px rgba(103, 61, 230, 0.35)",
        "blue-glow": "0 0 35px -5px rgba(123, 102, 255, 0.3)",
        "glass-card": "0 8px 32px 0 rgba(0, 0, 0, 0.45)",
      },
    },
  },
  plugins: [],
};
