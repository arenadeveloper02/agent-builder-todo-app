import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#F3F8FE',
          600: '#1A73E8',
          700: '#1557B0',
          800: '#104287',
          900: '#0A2E5D',
        },
        grey: {
          50: '#F7F8F9',
          100: '#EFF1F3',
          200: '#E3E6EA',
          300: '#CDD2D9',
          400: '#A9AFBC',
          500: '#8A8F9D',
          600: '#6D717F',
          700: '#55585F',
          800: '#3E4046',
          900: '#2C2D33',
        },
        success: {
          50: '#EFFBF5',
          300: '#9FE4C6',
          600: '#3BC884',
          700: '#2FA06A',
          800: '#237850',
        },
        warning: {
          50: '#FFF4EE',
          300: '#FDC4A3',
          600: '#FB8145',
          700: '#C96737',
          800: '#974D2A',
        },
        error: {
          50: '#FEEFEF',
          300: '#FAA3A3',
          600: '#F31A1A',
          700: '#C21515',
          800: '#921010',
        },
      },
      fontFamily: {
        sans: ['var(--font-poppins)', 'Poppins', 'sans-serif'],
      },
      boxShadow: {
        'ds-sm': '0 1px 2px rgba(44,45,51,0.08)',
        'ds-md': '0 2px 8px rgba(44,45,51,0.10)',
        'ds-lg': '0 4px 16px rgba(44,45,51,0.12)',
      },
    },
  },
  plugins: [],
}

export default config
