import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#4175FC",
          dark: "#084AF3",
          light: "#6B95FF",
        },
        teal: {
          DEFAULT: "#67A9A4",
          dark: "#4F8E89",
          light: "#8AC4C0",
        },
        navy: {
          DEFAULT: "#101218",
          light: "#494B51",
        },
        gray: {
          50: "#F6F7F8",
          100: "#F3F5F5",
          200: "#E5E7EB",
          300: "#D1D5DB",
          400: "#9CA3AF",
          500: "#6B7280",
          600: "#4B5563",
          700: "#374151",
          800: "#1F2937",
          900: "#111827",
        },
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #4175FC 0%, #67A9A4 100%)",
        "gradient-dark": "linear-gradient(135deg, #101218 0%, #4175FC 100%)",
        "gradient-teal": "linear-gradient(135deg, #67A9A4 0%, #4175FC 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
