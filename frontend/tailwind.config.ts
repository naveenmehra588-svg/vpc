import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./hooks/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}", "./store/**/*.{ts,tsx}"],
  theme: { extend: { colors: { brand: { 50: "#ecfeff", 100: "#cffafe", 500: "#06b6d4", 600: "#0891b2", 900: "#164e63" }, coral: "#ff7a59" }, fontFamily: { sans: ["var(--font-sans)", "Inter", "system-ui"] }, boxShadow: { glow: "0 25px 80px -25px rgba(6,182,212,.55)", card: "0 20px 60px -32px rgba(15,23,42,.35)" }, borderRadius: { "4xl": "2rem" }, keyframes: { float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } } }, animation: { float: "float 6s ease-in-out infinite" } } },
  plugins: []
};
export default config;
