import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "mor-bg": "#050505",
        "mor-bg2": "#0d0d0d",
        "mor-panel": "#111111",
        "mor-border": "#1e1e1e",
        "mor-text": "#d6d6d6",
        "mor-text2": "#7d7d7d",
        "mor-accent": "#8b0000",
        "mor-green": "#00ff9f",
      },
      fontFamily: {
        mono: ["IBM Plex Mono", "monospace"],
        alt:  ["Space Mono", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
