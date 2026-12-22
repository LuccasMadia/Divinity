import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Cores da peça ativa (ver app/globals.css e data/products.ts).
        fundo: "var(--fundo)",
        texto: "var(--texto)",
      },
      fontFamily: {
        sans: ["var(--font-archivo)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
