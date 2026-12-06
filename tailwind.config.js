import colors from 'tailwindcss/colors';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: colors.teal,
        navy: {
          DEFAULT: '#132238',
          light: '#1E3352',
          muted: '#3D5573',
        },
        ember: {
          DEFAULT: '#C96A2B',
          light: '#E08A4F',
          soft: '#F7E9DD',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
