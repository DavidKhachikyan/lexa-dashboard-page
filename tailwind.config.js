/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    screens: {
      xs: '380px',
      sm: '575px',
      md: '768px',
      lg: '992px',
      xl: '1200px',
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: '#7a6fbe',
          dark: '#6B5DB8',
          light: '#A99EE8',
        },
        secondary: {
          DEFAULT: '#2a3242',
        },
        danger: {
          DEFAULT: '#d9596e',
        },
        teal: {
          DEFAULT: '#3db8ba',
        },
        dark: {
          bg: '#1f2430',
          card: '#2a3242',
          sidebar: '#1f2232',
        },
        light: {
          bg: '#f5f5f5',
        },
        topbar: {
          dark: '#2e3648',
        },
      },
    },
  },
  plugins: [],
};
