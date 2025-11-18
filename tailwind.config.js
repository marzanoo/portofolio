/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#3b82f6", // blue-500
        secondary: "#60a5fa", // blue-400
        accent: "#93c5fd", // blue-300
        bgLight: "#f0f9ff", // sky-50
        bgDark: "#0c4a6e", // sky-900
        textLight: "#075985", // sky-800
        textDark: "#e0f2fe", // sky-100
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        "gradient-bg": "linear-gradient(to bottom right, #e0f2fe, #f0f9ff)",
      },
    },
  },
  plugins: [],
};
