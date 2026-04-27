/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#070807',
          900: '#0d100f',
          850: '#121715',
          800: '#18201d',
          700: '#24302b',
        },
        brass: {
          500: '#d9a441',
          400: '#e8bd62',
          300: '#f4d48b',
        },
        mint: {
          400: '#73d8a2',
          300: '#9be7be',
        },
        ember: {
          500: '#f06a4f',
          400: '#ff8d73',
        },
      },
      boxShadow: {
        panel: '0 24px 80px rgba(0, 0, 0, 0.32)',
        brass: '0 18px 48px rgba(217, 164, 65, 0.18)',
      },
      backgroundImage: {
        'barber-grid':
          'linear-gradient(rgba(217,164,65,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(217,164,65,0.06) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}
