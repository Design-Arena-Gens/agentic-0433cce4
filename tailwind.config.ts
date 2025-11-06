import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        himal: {
          50: '#f7fbff',
          100: '#eef6fd',
          200: '#d9eafb',
          300: '#b7d7f7',
          400: '#8bbcf1',
          500: '#5a9be8',
          600: '#3a7bd0',
          700: '#2c61a7',
          800: '#274f85',
          900: '#243f69'
        },
        pahad: {
          50: '#f5faf6',
          100: '#e7f6ea',
          200: '#c4e9cc',
          300: '#97d4a8',
          400: '#5dbb7a',
          500: '#3b9d5a',
          600: '#2f7c47',
          700: '#2a613c',
          800: '#234f33',
          900: '#1d412c'
        },
        terai: {
          50: '#fff8f5',
          100: '#ffefe7',
          200: '#ffd9c4',
          300: '#ffb992',
          400: '#ff8f59',
          500: '#f36f33',
          600: '#cc5121',
          700: '#a6421c',
          800: '#85381a',
          900: '#6b2e17'
        }
      },
      boxShadow: {
        card: '0 8px 24px rgba(0,0,0,0.08)'
      }
    },
  },
  plugins: [],
}
export default config
