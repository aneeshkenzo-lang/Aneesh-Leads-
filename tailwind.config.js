/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#0A0B0F",
          surface: "#12141B",
          elevated: "#1A1D26",
        },
        porcelain: {
          DEFAULT: "#F4F6FA",
          card: "#FFFFFF",
        },
        electric: {
          DEFAULT: "#2563EB",
          bright: "#3B82F6",
          soft: "#60A5FA",
        },
      },
      fontFamily: {
        display: ["'Plus Jakarta Sans'", "'Inter'", "sans-serif"],
        sans: ["'Inter'", "sans-serif"],
      },
      boxShadow: {
        "glass-dark": "0 24px 64px -18px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.10)",
        "glass-light": "0 20px 50px -16px rgba(15, 23, 42, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.9)",
        "blue-subtle": "0 10px 30px -8px rgba(37, 99, 235, 0.45)",
      },
    },
  },
  plugins: [],
};
