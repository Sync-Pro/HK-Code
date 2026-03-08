/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#1e1e1e',
        'bg-secondary': '#252526',
        'bg-tertiary': '#2d2d30',
        'border-color': '#3e3e42',
        'text-primary': '#cccccc',
        'text-secondary': '#858585',
        'accent': '#007acc',
        'accent-hover': '#1a8ad4',
        'success': '#4ec9b0',
        'error': '#f14c4c',
        'warning': '#cca700',
        'user-message': '#264f78',
        'agent-message': '#2d2d30',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
}
