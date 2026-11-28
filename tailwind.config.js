/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          criatividade: '#842BDB',
          autoridade: '#000000',
          minimalismo: '#E8E8F0',
          inovacao: '#6020B4',
          energia: '#3E137E',
          profunda: '#230752',
        },
        surface: {
          bg: '#000000',
          card: '#0D0D11',
          cardElevated: '#141419',
          hover: '#1B1B22',
          border: '#23232D',
          borderSubtle: '#1C1C24',
        },
        content: {
          primary: '#E8E8F0',
          secondary: '#9395A1',
          muted: '#636772',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      borderRadius: {
        'card': '24px',
        'subcard': '18px',
        'pill': '9999px',
      },
      boxShadow: {
        'purple-glow': '0 0 50px -10px rgba(132, 43, 219, 0.35)',
        'purple-card': '0 8px 30px -4px rgba(96, 32, 180, 0.25)',
      }
    },
  },
  plugins: [],
}
