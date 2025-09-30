import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.css" ,
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        SeoulNamsan: ["SeoulNamsan","noto-sans", "sans-serif"], // Add your font name
        PenumbraSansStd: ['PenumbraSansStd', "SeoulNamsan", "noto-sans", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
