module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22d38a", // Primary EcoLens color
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#145231"
        },
        slate: {
          800: "#1e293b",
          850: "#0f172a",
          900: "#0f172a"
        }
      },
      backdropBlur: {
        xs: "2px"
      },
      animation: {
        "grid-bg": "grid-bg 20s linear infinite",
        "float": "float 3s ease-in-out infinite"
      },
      keyframes: {
        "grid-bg": {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "100px 100px" }
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" }
        }
      }
    }
  },
  plugins: [
    require("@tailwindcss/forms")
  ]
};
