/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "ui-sans-serif", "system-ui"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"]
      },
      colors: {
        primary: {
          50: "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#0f172a",
          950: "#0a0f1e"
        },
        accent: {
          400: "#22d3ee",
          500: "#06b6d4"
        },
        danger: {
          500: "#ef4444"
        },
        warning: {
          400: "#fbbf24"
        },
        success: {
          400: "#34d399"
        }
      },
      boxShadow: {
        glow: "0 0 28px rgba(6, 182, 212, 0.22)"
      }
    }
  },
  plugins: []
};
