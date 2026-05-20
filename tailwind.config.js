/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        blood: {
          500: "#d43434",
          600: "#a91f2b",
          700: "#7e1824",
        },
        crypt: {
          900: "#111017",
          950: "#08070b",
        },
        gold: "#f5c45e",
      },
      boxShadow: {
        glow: "0 0 32px rgba(212, 52, 52, 0.18)",
      },
    },
  },
  plugins: [],
};
