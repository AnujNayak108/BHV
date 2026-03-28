/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          light: '#f7f7f7',
          dark: '#1a1a1a',
          accent: '#0f0f0f'
        }
      }
    },
  },
  plugins: [],
}
