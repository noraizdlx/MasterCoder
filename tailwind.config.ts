import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        void: "#050816",
        panel: "#0b1025",
        signal: "#76f7ff",
        violetGlow: "#7c3aed"
      },
      boxShadow: {
        glow: "0 0 40px rgba(118, 247, 255, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
