/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#003343",
        secondary: "#BFD8F4",
        "text-color": "#1E293B",
      },
    },
  },
  plugins: [require("daisyui")],
}

