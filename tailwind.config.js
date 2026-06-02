/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        cream: {
          50: '#fefdf8',
          100: '#fdf9ec',
          200: '#faf0cc',
        },
        spice: {
          400: '#e8834a',
          500: '#d4622a',
          600: '#b8481a',
        },
        bark: {
          800: '#2c1810',
          900: '#1a0e08',
        }
      }
    },
  },
  plugins: [],
}
