import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#081326",
          900: "#0e2042",
          800: "#162e5c",
        },
        espma: {
          blue: "#1a4da1",
          "blue-hover": "#143d83",
          sky: "#0284c7",
          "sky-light": "#38bdf8",
        },
        spaces: {
          sand: "#f9dbaa",
          bronze: "#cc851d",
          orange: "#ed6c17",
          gold: "#e9b03d",
          clay: "#c4a377",
          amber: "#f49516",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 12px 32px -8px rgba(14, 32, 66, 0.08), 0 4px 12px -2px rgba(14, 32, 66, 0.04)",
        card: "0 20px 44px -12px rgba(14, 32, 66, 0.10), 0 4px 14px -4px rgba(14, 32, 66, 0.05)",
        cta: "0 14px 28px -6px rgba(26, 77, 161, 0.36)",
        phone: "0 28px 60px -14px rgba(14, 32, 66, 0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
