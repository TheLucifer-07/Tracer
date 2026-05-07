export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "bg-base": "#05070D",
        "bg-elevated": "#0D1320",
        "bg-panel": "#131B2B",
        "bg-panel-strong": "#192235",
        "bg-overlay": "rgba(5, 7, 13, 0.8)",

        "text-primary": "#F7F8FB",
        "text-secondary": "#B9C2D3",
        "text-muted": "#8390A6",
        "text-dim": "#5F6B82",

        "border-subtle": "#202938",
        "border-strong": "#314056",

        "accent-gold": "#7DD3C8",
        "accent-gold-soft": "#499D95",
        "accent-violet": "#7387FF",
        "accent-blue": "#93A9FF",
      },

      fontFamily: {
        sans: ["'Avenir Next'", "'Segoe UI'", "'Helvetica Neue'", "sans-serif"],
        serif: ["'Iowan Old Style'", "'Palatino Linotype'", "'Book Antiqua'", "serif"],
      },

      boxShadow: {
        soft: "0 28px 90px rgba(2, 8, 20, 0.42)",
        panel: "0 24px 80px rgba(3, 9, 21, 0.48)",
        glow: "0 20px 70px rgba(125, 211, 200, 0.16)",
        violet: "0 28px 80px rgba(115, 135, 255, 0.12)",
      },

      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(148,163,184,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.05) 1px, transparent 1px)",
      },

      letterSpacing: {
        brand: "0.24em",
        luxe: "0.18em",
      },

      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
