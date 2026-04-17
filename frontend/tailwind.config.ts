/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FF5722",
        "primary-dark": "#E64A19",
        "primary-light": "#FFEBEE",
        secondary: "#F57C00",
        background: "#FFF8F5",
        "text-primary": "#212121",
        "text-secondary": "#757575",
        "text-light": "#BDBDBD",
        neutral: "#FAFAFA",
      },
      fontFamily: {
        sans: ["Segoe UI", "Roboto", "sans-serif"],
      },
      spacing: {
        "section": "6rem",
      },
      borderRadius: {
        lg: "0.5rem",
      },
    },
  },
  plugins: [],
}
