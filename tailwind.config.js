/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        inventech: {
          bg: "#F2F4F7",
          panel: "#E4EBF2",
          blue: "#5B7C99",
          navy: "#1C2430",
          lavender: "#C9D7E4",
          white: "#FFFFFF",
          muted: "#6B7A8C",
          glow: "#A0C4FF",
          slate: "#8FA8BC",
        },
        navy: {
          900: "#1C2430",
          800: "#2A3544",
        },
        blue: {
          500: "#5B7C99",
        },
        cyan: {
          500: "#8FA8BC",
        },
      },
      fontFamily: {
        display: ["Syne", "sans-serif"],
        sans: ["Plus Jakarta Sans", "sans-serif"],
      },
      borderRadius: {
        glass: "1.25rem",
        "glass-lg": "1.75rem",
      },
      boxShadow: {
        glass: "0 12px 40px rgba(28, 48, 72, 0.1)",
        "glass-lg": "0 20px 56px rgba(28, 48, 72, 0.14)",
        soft: "0 4px 24px rgba(28, 48, 72, 0.06)",
      },
      backgroundImage: {
        "ice-gradient":
          "linear-gradient(135deg, #F2F4F7 0%, #E4EBF2 45%, #C9D7E4 100%)",
        "hero-glow":
          "radial-gradient(ellipse 80% 60% at 70% 40%, rgba(160,196,255,0.28) 0%, transparent 70%)",
        "slate-mist":
          "radial-gradient(ellipse 90% 70% at 50% 0%, #D8E2EC 0%, transparent 55%)",
      },
    },
  },
  plugins: [],
};
