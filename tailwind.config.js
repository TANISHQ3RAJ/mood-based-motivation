/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      colors: {
        pastel: {
          lavender: '#E6E6FA',
          blue: '#D4E6F1',
          cream: '#FFFDD0',
          pink: '#FADADD',
          mint: '#D1F2EB',
          peach: '#FFDAB9',
          text: '#4A4A4A',
          primary: '#7B68EE', // Medium Slate Blue for accents
        }
      },
      backgroundImage: {
        'gradient-soft': 'linear-gradient(135deg, #E6E6FA 0%, #D4E6F1 100%)',
        'gradient-warm': 'linear-gradient(135deg, #FFFDD0 0%, #FADADD 100%)',
      },
      animation: {
        blob: "blob 7s infinite",
      },
      keyframes: {
        blob: {
          "0%": {
            transform: "translate(0px, 0px) scale(1)",
          },
          "33%": {
            transform: "translate(30px, -50px) scale(1.1)",
          },
          "66%": {
            transform: "translate(-20px, 20px) scale(0.9)",
          },
          "100%": {
            transform: "translate(0px, 0px) scale(1)",
          },
        },
      },
    },
  },
  plugins: [],
}
