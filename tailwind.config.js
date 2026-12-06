/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#C8102E',
          50: '#FFF1F2',
          100: '#FFE2E5',
          200: '#FFC9D0',
          300: '#FF9DA9',
          400: '#F56E7D',
          500: '#E53D52',
          600: '#C8102E',
          700: '#A90F2A',
          800: '#8D1228',
          900: '#751326',
          950: '#470812',
        },
        navy: {
          DEFAULT: '#2D2020',
          light: '#4A3130',
          muted: '#735C59',
        },
        ember: {
          DEFAULT: '#B45F3C',
          light: '#D4845F',
          soft: '#F7E4DA',
        },
        surface: {
          DEFAULT: '#FFF8F6',
          strong: '#FBEDEA',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
