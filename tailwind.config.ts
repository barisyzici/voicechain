import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // Dark mode için class kullanımı (örn: <html class="dark">)
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // İstenen özel renkler
        "voice-purple": "#7C3AED",
        "voice-blue": "#2563EB",
      },
      keyframes: {
        // Ses dalgası animasyonu
        wave: {
          "0%, 100%": { height: "8px" },
          "50%": { height: "24px" },
        },
      },
      animation: {
        wave: "wave 1s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
