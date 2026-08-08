import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'DM Sans'", "sans-serif"],
      },
      colors: {
        golden: "#d4a574",
        cream: "#faf9f6",
        green: {
          700: "#2d6a4f",
          600: "#40916c",
        },
      },
      backgroundImage: {
        'gradient-farm': 'linear-gradient(180deg, #87ceeb 0%, #e0f6ff 50%, #90ee90 100%)',
      },
    },
  },
  plugins: [],
} satisfies Config;
