import type { Config } from "tailwindcss";

/**
 * Design tokens Sista Scale V1.
 *
 * Source de vérité : les variables CSS `--ss-*-rgb` définies dans `app/globals.css`
 * (dérivées de la palette officielle documentée dans `docs/PRODUCT-SPEC.md` §16 bis).
 * Tailwind consomme ces variables via `rgb(var(--token) / <alpha-value>)`, ce qui
 * permet les modificateurs d'opacité (ex. `border-ss-mauve/40`).
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "ss-black": "rgb(var(--ss-black-rgb) / <alpha-value>)",
        "ss-plum": "rgb(var(--ss-plum-rgb) / <alpha-value>)",
        "ss-mauve": "rgb(var(--ss-mauve-rgb) / <alpha-value>)",
        "ss-mauve-bright": "rgb(var(--ss-mauve-bright-rgb) / <alpha-value>)",
        "ss-mauve-soft": "rgb(var(--ss-mauve-soft-rgb) / <alpha-value>)",
        "ss-mint": "rgb(var(--ss-mint-rgb) / <alpha-value>)",
        "ss-ink": "rgb(var(--ss-ink-rgb) / <alpha-value>)",
        "ss-muted": "rgb(var(--ss-muted-rgb) / <alpha-value>)",
        "ss-muted-2": "rgb(var(--ss-muted-2-rgb) / <alpha-value>)",
      },
      fontFamily: {
        sora: ["var(--font-sora)", "system-ui", "sans-serif"],
        inter: ["var(--font-inter)", "system-ui", "sans-serif"],
        caveat: ["var(--font-caveat)", "cursive"],
      },
      // Tokens sémantiques dérivés des variables de globals.css.
      borderRadius: {
        pill: "var(--ss-radius-pill)",
        card: "var(--ss-radius-card)",
        modal: "var(--ss-radius-modal)",
      },
      boxShadow: {
        cta: "var(--ss-shadow-cta)",
        "cta-hover": "var(--ss-shadow-cta-hover)",
        card: "var(--ss-shadow-card)",
      },
      spacing: {
        section: "var(--ss-section-y)",
      },
      keyframes: {
        "ss-rise": {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "ss-halo-breathe": {
          "0%, 100%": { transform: "translate(-50%, -50%) scale(1)", opacity: "1" },
          "50%": { transform: "translate(-50%, -50%) scale(1.12)", opacity: "0.85" },
        },
        "ss-arrow-bob": {
          "0%, 100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(4px)" },
        },
      },
      animation: {
        "ss-rise": "ss-rise 0.7s ease both",
        "ss-halo-breathe": "ss-halo-breathe 12s ease-in-out infinite",
        "ss-arrow-bob": "ss-arrow-bob 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
