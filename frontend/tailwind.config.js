/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#060608',    // Deep slate black
          darker: '#020203',  // Pure dark
          blue: '#0052FF',    // Electric Blue
          electric: '#00D2FF',// Cyan Accent
          gray: '#121217',    // Card backgrounds
          border: '#1F1F2E',  // Card borders
          textGray: '#94A3B8' // Cool gray for sub-texts
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}
