import defaultTheme from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0B2545',
          steel: '#1D5FA8',
          'steel-dark': '#164A85',
          mist: '#E8EDF2',
          ink: '#0F172A',
        },
        wa: {
          DEFAULT: '#15803D',
          dark: '#166534',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans Variable"', ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [],
};
