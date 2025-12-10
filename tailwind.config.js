/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Fredoka One', 'cursive'],
        body: ['Nunito', 'sans-serif'],
      },
      colors: {
        'custom-pink': '#FF66A0',
        'custom-yellow': '#FFD966',
        'custom-blue': '#66B2FF',
        'custom-green': '#66FF99',
        'custom-purple': '#A066FF',
        'custom-navy': '#1B1F2B',
      },
    },
  },
  plugins: [],
}
