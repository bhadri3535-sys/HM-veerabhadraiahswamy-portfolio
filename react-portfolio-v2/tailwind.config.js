/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: { 950: "#06142e", 900: "#0a1f44", 800: "#10295a", 700: "#17376f" },
        royal: { 500: "#2563eb", 600: "#1d4ed8", 700: "#1e40af" },
        cyan: { 400: "#22d3ee", 500: "#06b6d4", 600: "#0891b2" },
        mist: { 50: "#f8fafc", 100: "#f1f5f9", 200: "#e2e8f0" },
      },
      fontFamily: {
        display: ['"Sora Variable"', "system-ui", "sans-serif"],
        sans: ['"Inter Variable"', "system-ui", "-apple-system", "Segoe UI", "Arial", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(10,31,68,.06), 0 10px 30px -12px rgba(10,31,68,.18)",
        glow: "0 0 0 1px rgba(34,211,238,.35), 0 18px 50px -18px rgba(37,99,235,.55)",
      },
      keyframes: {
        spinSlow: { to: { transform: "rotate(360deg)" } },
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
      },
      animation: {
        "spin-slow": "spinSlow 28s linear infinite",
        floaty: "floaty 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
