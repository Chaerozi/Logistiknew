/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#144A27',
          50: '#E8F5EC',
          100: '#D1EBD9',
          200: '#A3D7B3',
          300: '#75C38D',
          400: '#47AF67',
          500: '#144A27',
          600: '#0F3A1E',
          700: '#0A2915',
          800: '#05190C',
          900: '#030D06',
        },
        secondary: {
          DEFAULT: '#1B7A3D',
          50: '#E9F4EE',
          100: '#D3E9DD',
          200: '#A7D3BB',
          300: '#7BBD99',
          400: '#4FA777',
          500: '#1B7A3D',
          600: '#156231',
          700: '#0F4925',
          800: '#0A3119',
          900: '#05190C',
        },
        accent: {
          DEFAULT: '#3E9B4F',
          50: '#ECF7EE',
          100: '#D9EFDD',
          200: '#B3DFBB',
          300: '#8DCF99',
          400: '#61BF77',
          500: '#3E9B4F',
          600: '#327C40',
          700: '#265D30',
          800: '#1A3E20',
          900: '#0D1F10',
        },
        brand: {
          white: '#FFFFFF',
          background: '#F7F9F8',
          border: '#E5E7EB',
          heading: '#1F2937',
          body: '#6B7280',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 6px -1px rgba(20, 74, 39, 0.05), 0 2px 4px -1px rgba(20, 74, 39, 0.03)',
        'medium': '0 10px 15px -3px rgba(20, 74, 39, 0.08), 0 4px 6px -2px rgba(20, 74, 39, 0.04)',
        'large': '0 20px 25px -5px rgba(20, 74, 39, 0.1), 0 10px 10px -5px rgba(20, 74, 39, 0.04)',
        'xl': '0 25px 50px -12px rgba(20, 74, 39, 0.15)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.3s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
