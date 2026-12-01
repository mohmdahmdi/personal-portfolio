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
        ink: "#07070a",
        paper: "#f4efe6",
        copper: "#4f8cff",
        mist: "#a39b90",
      },
      fontFamily: {
        sans: ["var(--font-fantasy)", "Palatino", "serif"],
        serif: ["var(--font-fantasy)", "Palatino", "serif"],
        mono: ["var(--font-fantasy)", "Palatino", "serif"],
      },
      maxWidth: {
        page: "72rem",
      },
    },
  },
  plugins: [],
};
export default config;
