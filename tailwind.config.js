/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef7ee',
          100: '#fdedd3',
          200: '#fad5a5',
          300: '#f6b468',
          400: '#f18924',
          500: '#ea6709',
          600: '#d64c04',
          700: '#b03905',
          800: '#8e2f09',
          900: '#752809',
        },
      },
    },
  },
  plugins: [],
}
