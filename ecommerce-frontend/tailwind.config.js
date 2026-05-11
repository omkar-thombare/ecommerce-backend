/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef2ff",
          100: "#e0e7ff",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          900: "#312e81",
        },
        royal: {
          500: "#8b5cf6",
          600: "#7c3aed",
          700: "#6d28d9",
        },
        ink: "#0f172a",
        gold: "#f59e0b",
      },
      boxShadow: {
        soft: "0 18px 45px rgba(15, 23, 42, 0.10)",
        lift: "0 22px 55px rgba(15, 23, 42, 0.18)",
      },
      backgroundImage: {
        "hero-glow": "radial-gradient(circle at 16% 20%, rgba(129,140,248,0.34), transparent 28%), radial-gradient(circle at 86% 8%, rgba(168,85,247,0.24), transparent 28%), linear-gradient(135deg, #0f172a 0%, #312e81 48%, #581c87 100%)",
        "card-shine": "linear-gradient(135deg, rgba(255,255,255,0.95), rgba(238,242,255,0.78))",
        "cartify-gradient": "linear-gradient(135deg, #6366f1 0%, #7c3aed 55%, #111827 100%)",
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        shimmer: "shimmer 1.8s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-700px 0" },
          "100%": { backgroundPosition: "700px 0" },
        },
      },
    },
  },
  plugins: [],
};
