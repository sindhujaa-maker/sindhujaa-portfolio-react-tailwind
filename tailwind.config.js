/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1021",
        accent: "#6C63FF",
        soft: "#EDE9FE"
      }
    }
  },
  plugins: []
}
