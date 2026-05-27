/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        restaurant: {
          bg: '#1a1a1a',
          card: '#252525',
          border: '#333333',
          accent: '#f59e0b',
          accentHover: '#d97706',
          text: '#ffffff',
          textMuted: '#9ca3af',
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
