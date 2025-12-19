/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        dark: {
          bg: '#121212',
          text: '#E5E7EB',
        },
        light: {
          bg: '#F9FAFB',
          text: '#1F2937',
          card: '#FFFFFF',
          border: '#E5E7EB',
        },
        primary: '#E63946',
        secondary: '#4CC9F0',
      },
    },
  },
  plugins: [],
}

