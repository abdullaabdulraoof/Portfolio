/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        hand: ['Caveat', 'cursive'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper: {
          bg: '#f6f5f0',
          card: '#ffffff',
          subtle: '#efede6',
          line: '#e4e1d8',
        },
        ink: {
          DEFAULT: '#1c1b19',
          muted: '#6c6861',
          soft: '#8c877f',
        },
        clay: {
          DEFAULT: '#b85c3e',
          soft: '#f5e8e3',
        },
      },
    },
  },
  plugins: [],
};
