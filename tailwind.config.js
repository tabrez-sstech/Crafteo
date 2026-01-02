/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#C56A4A', // Terracotta - Main brand color
          dark: '#A85638',
          light: '#D48160',
        },
        secondary: {
          DEFAULT: '#6B7D5A', // Olive Green - Secondary/Accent
          light: '#8A9C77',
          dark: '#4F5E44',
        },
        background: {
          light: '#FFFFFF', // White - Clean base
          dark: '#2F3E34', // Dark Olive - Footer background
          gray: '#EAEAEA', // Borders and dividers
        },
      },
      fontFamily: {
        sans: ['Assistant', 'sans-serif'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      borderRadius: {
        'xl': '1rem',
      },
      boxShadow: {
        'custom': '0 2px 16px 4px rgba(40,44,63,.07)',
      },
    },
  },
  plugins: [],
}
