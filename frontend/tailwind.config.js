/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef8ff",
          100: "#d8eeff",
          500: "#0f6cbd",
          600: "#0a5ca4",
          700: "#084e8a"
        }
      },
      boxShadow: {
        soft: "0 8px 24px rgba(15, 108, 189, 0.12)"
      }
    }
  },
  plugins: []
};
