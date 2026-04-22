/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f9ff",
          100: "#e0f2ff",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c3d66"
        },
        accent: {
          50: "#f5f3ff",
          100: "#ede9fe",
          500: "#8b5cf6",
          600: "#7c3aed",
          700: "#6d28d9"
        },
        premium: {
          dark: "#0f172a",
          light: "#f8fafc",
          muted: "#64748b"
        }
      },
      fontSize: {
        xs: ["0.75rem", { lineHeight: "1rem" }],
        sm: ["0.875rem", { lineHeight: "1.25rem" }],
        base: ["1rem", { lineHeight: "1.5rem" }],
        lg: ["1.125rem", { lineHeight: "1.75rem" }],
        xl: ["1.25rem", { lineHeight: "1.75rem" }],
        "2xl": ["1.5rem", { lineHeight: "2rem" }],
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }],
        "4xl": ["2.25rem", { lineHeight: "2.5rem" }]
      },
      fontFamily: {
        sans: ['"Segoe UI"', '"Poppins"', '"Inter"', 'sans-serif'],
        display: ['"Poppins"', '"Segoe UI"', 'sans-serif']
      },
      boxShadow: {
        soft: "0 4px 12px rgba(0, 0, 0, 0.08)",
        medium: "0 8px 24px rgba(0, 0, 0, 0.12)",
        large: "0 12px 40px rgba(0, 0, 0, 0.15)",
        elegant: "0 20px 60px rgba(0, 0, 0, 0.18)",
        glow: "0 0 20px rgba(14, 165, 233, 0.3)",
        "glow-accent": "0 0 20px rgba(139, 92, 246, 0.3)"
      },
      backgroundImage: {
        gradient1: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        gradient2: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        gradient3: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        gradient4: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
        "premium-gradient": "linear-gradient(180deg, #0f172a 0%, #1e293b 100%)",
        "light-gradient": "radial-gradient(circle at 100% 0%, #e0f2ff 0%, #f8fafc 60%)"
      },
      backdropBlur: {
        xs: "2px",
        sm: "4px"
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-in-out",
        "slide-up": "slideUp 0.4s ease-out",
        "scale-in": "scaleIn 0.3s ease-out",
        "pulse-soft": "pulseSoft 2s ease-in-out infinite"
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" }
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" }
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" }
        }
      },
      borderRadius: {
        sm: "0.375rem",
        md: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem"
      }
    }
  },
  plugins: [
    function ({ addComponents }) {
      addComponents({
        ".btn-primary": {
          "@apply px-4 py-2.5 rounded-lg font-semibold text-sm text-white bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed":
            {}
        },
        ".btn-secondary": {
          "@apply px-4 py-2.5 rounded-lg font-semibold text-sm text-brand-600 bg-brand-50 hover:bg-brand-100 transition-all duration-200 border border-brand-200 cursor-pointer disabled:opacity-50":
            {}
        },
        ".btn-outline": {
          "@apply px-4 py-2.5 rounded-lg font-semibold text-sm text-slate-700 bg-white hover:bg-slate-50 transition-all duration-200 border border-slate-200 hover:border-slate-300 cursor-pointer shadow-soft":
            {}
        },
        ".card-base": {
          "@apply rounded-xl border border-slate-200 bg-white shadow-soft hover:shadow-medium transition-shadow duration-200":
            {}
        },
        ".card-elevated": {
          "@apply rounded-xl bg-white shadow-medium hover:shadow-large transition-all duration-300 border-0":
            {}
        },
        ".card-gradient": {
          "@apply rounded-xl bg-gradient-to-br border border-white/20 shadow-elegant":
            {}
        },
        ".input-base": {
          "@apply w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder-slate-400 transition-all duration-200 focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 disabled:bg-slate-50 disabled:text-slate-400":
            {}
        },
        ".text-gradient": {
          "@apply bg-gradient-to-r from-brand-600 to-accent-600 bg-clip-text text-transparent":
            {}
        }
      })
    }
  ]
};
