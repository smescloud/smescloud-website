import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef6ff',
          100: '#d8e9ff',
          200: '#b8d7ff',
          300: '#8cb7ff',
          400: '#5f92ff',
          500: '#386cff',
          600: '#2952d6',
          700: '#203f9f',
          800: '#1a337c',
          900: '#162c62'
        },
        surface: {
          50: '#f9fbff',
          100: '#f4f7ff',
          200: '#ebefff',
          300: '#dfe4ff'
        }
      },
      boxShadow: {
        soft: '0 20px 60px rgba(15, 23, 42, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease forwards'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      }
    }
  },
  plugins: []
};

export default config;
