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
        almond: "#f7f1ea",
        blush: "#ebd8d0",
        rosewood: "#8f6b5b",
        cocoa: "#46332c",
        gold: "#c5a46d",
        ink: "#221814"
      },
      boxShadow: {
        halo: "0 30px 80px rgba(92, 63, 49, 0.12)",
        glass: "0 18px 44px rgba(88, 61, 48, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
