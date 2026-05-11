/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#251174',
          gold: '#fbae17',
        },
      },
    },
  },
  plugins: [],
};
