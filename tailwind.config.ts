import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["VT323", "monospace"],
        nokia: ["VT323", "monospace"],
        pixel: ["'Press Start 2P'", "monospace"],
        mono: ["'Share Tech Mono'", "monospace"],
      },
      colors: {
        nokia: {
          bg: "#000000",
          surface: "#0a0a0a",
          raised: "#141414",
          border: "#2a2a2a",
          "border-strong": "#404040",
          primary: "#0077c8",
          "primary-dim": "#004a80",
          accent: "#00d4ff",
          "accent-dim": "#0099bb",
          text: "#ffffff",
          "text-secondary": "#a0a0a0",
          "text-muted": "#505050",
          success: "#00cc44",
          warning: "#ffcc00",
          danger: "#ff3333",
        },
      },
      fontSize: {
        // Ensure Tailwind text utilities render VT323 at readable integer sizes
        "nokia-xs": ["14px", { lineHeight: "1.4" }],
        "nokia-sm": ["16px", { lineHeight: "1.4" }],
        "nokia-base": ["18px", { lineHeight: "1.4" }],
        "nokia-lg": ["20px", { lineHeight: "1.3" }],
        "nokia-xl": ["24px", { lineHeight: "1.2" }],
        "nokia-2xl": ["28px", { lineHeight: "1.1" }],
      },
    },
  },
  plugins: [],
};

export default config;
