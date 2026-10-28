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
        ivory: "#FAF8F2",
        forest: {
          DEFAULT: "#245C46",
          50: "#f0f7f4",
          100: "#dbeef5",
          200: "#b5decb",
          300: "#86c4a8",
          400: "#55a583",
          500: "#245C46",
          600: "#1e4d3a",
          700: "#183e2f",
          800: "#122f24",
          900: "#0b1f18",
        },
        terracotta: {
          DEFAULT: "#D98262",
          50: "#fcf4f1",
          100: "#f8e6de",
          200: "#f1cbbe",
          300: "#e7ad9a",
          400: "#D98262",
          500: "#c76744",
          600: "#a95133",
          700: "#883f27",
          800: "#693220",
          900: "#4b2417",
        },
        charcoal: {
          DEFAULT: "#252923",
          50: "#f6f7f6",
          100: "#e2e4e1",
          200: "#c4c8c2",
          300: "#9da39b",
          400: "#6c7369",
          500: "#252923",
          600: "#1f221d",
          700: "#181a17",
          800: "#111310",
          900: "#0a0b0a",
        },
        warmGray: {
          DEFAULT: "#E7E2D8",
          border: "#E7E2D8",
          hover: "#ded8cb",
          muted: "#8c877d",
        },
        mutedSuccess: {
          DEFAULT: "#367A57",
          light: "#eaf5ef",
        },
      },
      fontFamily: {
        serif: ["Merriweather", "Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["Inter", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
      },
      borderRadius: {
        'book': '4px 12px 12px 4px',
      },
      boxShadow: {
        'book': '0 4px 14px 0 rgba(37, 41, 35, 0.08), 0 1px 3px 0 rgba(37, 41, 35, 0.04)',
        'book-lg': '0 10px 25px -3px rgba(37, 41, 35, 0.12), 0 4px 6px -2px rgba(37, 41, 35, 0.05)',
      }
    },
  },
  plugins: [],
};
export default config;
