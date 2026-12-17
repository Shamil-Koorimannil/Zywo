import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

/* Tokens mirror Zywo Design System v2 (neo-minimal). */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      white: "#FFFFFF",
      milk: "#F7F9FC",
      hairline: "#E8ECF4",
      ink: "#1C2152",
      muted: "#5A6190",
      indigo: { DEFAULT: "#2A3276", 80: "#454D94", 60: "#5F65AF", 40: "#8C90DE", 20: "#BBBDFF" },
      peri: { DEFAULT: "#8391C8", 80: "#A6B4EE", 60: "#CAD7FF", 40: "#E6F4FF", 20: "#EFFCFF" },
      success: { DEFAULT: "#18774E", tint: "#E3F6EC" },
      danger: { DEFAULT: "#C0344D", tint: "#FBE7EB" },
    },
    borderRadius: { none: "0", sm: "10px", md: "16px", lg: "20px", xl: "28px", full: "9999px" },
    boxShadow: {
      card: "0 1px 2px rgb(42 50 118 / 0.04)",
      float: "0 24px 48px -16px rgb(42 50 118 / 0.18)",
      none: "none",
    },
    extend: {
      fontFamily: {
        head: ["var(--font-changa)", "sans-serif"],
        body: ["var(--font-roboto)", "sans-serif"],
        accent: ["var(--font-zain)", "sans-serif"],
      },
      backgroundImage: {
        soft: "linear-gradient(180deg, #FFFFFF, #E6F4FF)",
        diagonal: "linear-gradient(160deg, #FFFFFF, #E6F4FF)",
        strong: "linear-gradient(180deg, #FFFFFF, #CAD7FF)",
      },
    },
  },
  plugins: [
    /* The landing stage switches on shape, not width: copy beside the object, or below it. */
    plugin(({ addVariant }) => {
      addVariant("wide", "@media (min-width: 768px) and (min-aspect-ratio: 95/100)");
      /* Scroll-pinned scenes: only with scripts on and motion allowed. */
      addVariant("pin", "@media (prefers-reduced-motion: no-preference) { .js & }");
      addVariant("short", "@media (min-width: 768px) and (max-height: 560px)");
      addVariant("tall", "@media (max-width: 767.9px), (max-aspect-ratio: 94.99/100)");
    }),
  ],
};
export default config;
