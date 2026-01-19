/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'chibi-pink': '#FFB3D9',
        'chibi-beige': '#F5F0E8',
        'chibi-dark-beige': '#E8DCC8',
        'chibi-orange': '#FFD9B3',
        'chibi-purple': '#E6D9FF',
        'chibi-green': '#D9FFE6',
      },
    },
  },
  plugins: [],
}
