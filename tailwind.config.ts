/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
      },
      animation: {
        "glare": "glare 1.5s ease-in-out infinite",
        "laser": "laser 3s linear infinite",
        "spin-slow": "spin 8s linear infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
      },
      keyframes: {
        glare: {
          "0%": { transform: "translateX(-200%) skewX(-15deg)" },
          "50%": { transform: "translateX(200%) skewX(-15deg)" },
          "100%": { transform: "translateX(200%) skewX(-15deg)" },
        },
        laser: {
          "0%": { transform: "translateX(-150%)", opacity: "0" },
          "50%": { opacity: "1" },
          "100%": { transform: "translateX(150%)", opacity: "0" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.2", transform: "scale(1)" },
          "50%": { opacity: "0.5", transform: "scale(1.05)" },
        },
      },
    },
  },
  plugins: [],
};
