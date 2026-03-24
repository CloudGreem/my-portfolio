import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0A0B",
        surface: "#141418",
        textPrimary: "#F4F4F5",
        textMuted: "#A1A1AA",
        accent: "#8B5CF6"
      }
    }
  },
  plugins: []
};

export default config;
