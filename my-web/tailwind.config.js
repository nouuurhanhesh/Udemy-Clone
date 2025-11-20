/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'udemy-purple': '#5624d0',
        'udemy-dark': '#1c1d1f',
        'udemy-orange': '#f3ca8c',
        'udemy-purple-hover': '#4a1fb8',
      },
    },
  },
  plugins: [],
}

