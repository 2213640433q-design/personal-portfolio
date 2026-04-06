import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "#09090b",
        card: "#18181b",
        border: "#27272a",
        text: "#fafafa",
        muted: "#a1a1aa",
        primary: "#3b82f6",
        success: "#10b981",
        danger: "#f43f5e"
      }
    }
  },
  plugins: []
};

export default config;
