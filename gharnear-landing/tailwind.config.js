/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#6C63FF",
        "primary-hover": "#5a52d5",
        "background-light": "#F9FAFB",
        "surface-light": "#FFFFFF",
        "text-light": "#1F2937",
        "muted-light": "#6B7280",
        "border-light": "#E5E7EB",
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
    },
  },
  plugins: [],
};
