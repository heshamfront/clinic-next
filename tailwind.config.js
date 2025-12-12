/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Nature Palette - ألوان الطبيعة
        primary: {
          50: '#f4f7f2',
          100: '#e6efe0',
          200: '#cfe2c3',
          300: '#adce9d',
          400: '#8bae66', // Secondary Green provided
          500: '#628141', // Primary Green provided
          600: '#4d6632',
          700: '#3d5029',
          800: '#324123',
          900: '#1b211a', // Dark provided
          950: '#0e110d',
        },
        // Accent / Beige
        accent: {
          50: '#fdfbf6',
          100: '#fbf6ec',
          200: '#f6ebd6',
          300: '#ebd5ab', // Beige provided
          400: '#decda5', // slightly darker beige for borders etc
          500: '#cbb06d',
          600: '#b08d55',
          700: '#8d6b44',
          800: '#74563b',
          900: '#604733',
        },
        // Mapping existing medical names to new palette for compatibility
        medical: {
          50: '#f4f7f2',
          100: '#e6efe0',
          200: '#cfe2c3',
          300: '#adce9d',
          400: '#8bae66',
          500: '#628141',
          600: '#4d6632',
          700: '#3d5029',
          800: '#324123',
          900: '#1b211a',
          blue: '#628141',
          'blue-dark': '#4d6632',
          'blue-light': '#8bae66',
          green: '#628141',
          'green-dark': '#3d5029',
          'green-light': '#8bae66',
          teal: '#628141',
          'teal-dark': '#3d5029',
          'teal-light': '#8bae66',
          purple: '#1b211a',
          'purple-dark': '#000000',
          'purple-light': '#324123',
          light: '#fbf6ec',
          'light-gray': '#ebd5ab',
        },
        // Neutral Colors
        neutral: {
          50: '#fbf8f3',
          100: '#f5f0e6',
          200: '#ebd5ab', // Using beige as a base for neutrals
          300: '#dcc69c',
          400: '#9e9e9e',
          500: '#757575',
          600: '#628141', // Tinted with green
          700: '#404040',
          800: '#1b211a', // Dark provided
          900: '#111410',
        },
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #628141 0%, #4d6632 100%)',
        'gradient-medical': 'linear-gradient(135deg, #628141 0%, #3d5029 100%)',
        'gradient-purple': 'linear-gradient(135deg, #1b211a 0%, #324123 100%)',
        'gradient-cyan': 'linear-gradient(135deg, #8bae66 0%, #628141 100%)',
        'gradient-hero': 'linear-gradient(135deg, #1b211a 0%, #628141 50%, #8bae66 100%)',
        'gradient-soft': 'linear-gradient(135deg, #fbf6ec 0%, #ebd5ab 100%)',
      },
      boxShadow: {
        'medical': '0 4px 6px -1px rgba(98, 129, 65, 0.1), 0 2px 4px -1px rgba(98, 129, 65, 0.06)',
        'medical-lg': '0 10px 15px -3px rgba(98, 129, 65, 0.1), 0 4px 6px -2px rgba(98, 129, 65, 0.05)',
      },
    },
  },
  plugins: [],
}

