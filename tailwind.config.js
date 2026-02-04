/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: '#facc15', // yellow-400
          'yellow-dark': '#eab308', // yellow-500
          'yellow-light': '#fef08a', // yellow-200
        },
        slate: {
          750: '#273549',
          800: '#1e293b',
          850: '#151e2d',
          900: '#0f172a',
        }
      },
      boxShadow: {
        'yellow-glow': '0 0 15px -3px rgba(250, 204, 21, 0.3), 0 0 6px -2px rgba(250, 204, 21, 0.1)',
        'yellow-strong': '0 0 25px -5px rgba(250, 204, 21, 0.4), 0 0 10px -6px rgba(250, 204, 21, 0.2)',
      },
      animation: {
        'pulse-yellow': 'pulseYellow 2s infinite ease-in-out',
      },
      keyframes: {
        pulseYellow: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(250, 204, 21, 0.2)' },
          '50%': { boxShadow: '0 0 25px rgba(250, 204, 21, 0.5)' },
        }
      }
    },
  },
  plugins: [],
}
