/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Check these dots and slashes!
  ],
  theme: {
    extend: {
      colors: {
        'rose-gold': '#E7C1B8',
        'soft-cream': '#FAF7F2',
        'luxury-gold': '#D4AF37',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
      },
    },
  },
  plugins: [],
}