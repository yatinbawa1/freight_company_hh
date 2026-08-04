/** @type {import('tailwindcss').Config} */
// Tailwind v4 reads its primary theme from `@theme` in app/globals.css.
// This legacy-style config is kept for compatibility/reference and is
// wired into the CSS build via the `@config` directive in globals.css.
export default {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        graphite: {
          950: "oklch(0.15 0.015 262)",
          900: "oklch(0.2 0.018 262)",
          850: "oklch(0.24 0.02 262)",
          800: "oklch(0.29 0.02 262)",
          700: "oklch(0.37 0.022 262)",
          600: "oklch(0.45 0.024 262)",
        },
        concrete: {
          100: "oklch(0.94 0.006 95)",
          200: "oklch(0.9 0.008 95)",
          300: "oklch(0.85 0.01 95)",
          400: "oklch(0.78 0.012 95)",
          500: "oklch(0.68 0.014 95)",
          600: "oklch(0.58 0.016 95)",
        },
        signal: {
          300: "oklch(0.84 0.16 44)",
          400: "oklch(0.78 0.19 44)",
          500: "oklch(0.68 0.2 44)",
          600: "oklch(0.58 0.18 44)",
          700: "oklch(0.49 0.15 44)",
        },
        steel: {
          300: "oklch(0.75 0.07 245)",
          400: "oklch(0.65 0.1 245)",
          500: "oklch(0.55 0.13 248)",
          600: "oklch(0.47 0.13 250)",
        },
      },
    },
  },
  plugins: [],
};
