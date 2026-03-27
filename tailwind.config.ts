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
        primary: "#0F5C6B",
        "primary-light": "#1E88A0",
        "primary-dark": "#0A404B",
        "pneumonia-positive": "#D32F2F",
        "pneumonia-negative": "#2E7D32",
        inconclusive: "#F57C00",
        "confidence-low": "#FEF3C7",
        "confidence-mid": "#FDBA74",
        "confidence-high": "#DC2626",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
export default config;
