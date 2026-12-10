/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Maroon resmi Telkom University (#B6252A / #ED1E28)
        brand: {
          DEFAULT: '#B6252A',
          50: '#FBF2F2',
          100: '#F7E3E3',
          200: '#EFC6C6',
          300: '#E29A9E',
          400: '#D35B63',
          500: '#C7333B',
          600: '#B6252A',
          700: '#9A1E24',
          800: '#7C181E',
          900: '#5F1218',
          950: '#380A0E',
        },
        // Tinta maroon gelap: teks utama & latar section gelap (pengganti navy cokelat lama)
        navy: {
          DEFAULT: '#2E0D15',
          light: '#571D2B',
          muted: '#6E5753',
        },
        // Tembaga untuk aksen kecil — digelapkan agar teks putih/ di atasnya lulus AA
        ember: {
          DEFAULT: '#9C4A2E',
          light: '#DCA87C',
          soft: '#F7E7DC',
        },
        gold: {
          DEFAULT: '#B9973B',
          soft: '#F3EAD3',
        },
        surface: {
          DEFAULT: '#FFF9F4',
          strong: '#F9ECE5',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Source Serif 4"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
