/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#caf0f8',   // Light Cyan
          100: '#90e0ef',  // Frosted Blue
          200: '#00b4d8',  // Turquoise Surf
          300: '#0077b6',  // Bright Teal Blue
          400: '#0077b6',  // Bright Teal Blue
          500: '#0077b6',  // Bright Teal Blue (main)
          600: '#03045e',  // Deep Twilight
          700: '#03045e',  // Deep Twilight
          800: '#03045e',  // Deep Twilight
          900: '#03045e',  // Deep Twilight
        },
        blue: {
          50: '#caf0f8',   // Light Cyan
          100: '#90e0ef',  // Frosted Blue
          200: '#90e0ef',  // Frosted Blue
          300: '#00b4d8',  // Turquoise Surf
          400: '#00b4d8',  // Turquoise Surf
          500: '#0077b6',  // Bright Teal Blue
          600: '#0077b6',  // Bright Teal Blue
          700: '#03045e',  // Deep Twilight
          800: '#03045e',  // Deep Twilight
          900: '#03045e',  // Deep Twilight
        },
      },
    },
  },
  plugins: [],
}
