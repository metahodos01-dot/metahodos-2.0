import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#F89F5A',
          pink: '#EF6F6C',
          green: '#8CC63F',
          'gray-dark': '#3C3C3C',
          'gray-medium': '#4A4A4A',
          'gray-light': '#F5F5F5',
          'gray-border': '#E0E0E0',
        },
      },
      fontFamily: {
        headings: ['Saira Condensed', 'sans-serif'],
        body: ['Lato', 'sans-serif'],
      },
      fontSize: {
        'hero': ['86px', { lineHeight: '1.1' }],
        'h1': ['56px', { lineHeight: '1.2' }],
        'h2': ['32px', { lineHeight: '1.3' }],
        'subtitle': ['22px', { lineHeight: '1.5' }],
        'body': ['19px', { lineHeight: '1.8' }],
      },
      borderRadius: {
        'pill': '30px',
        'card': '20px',
      },
      boxShadow: {
        'card': '0 5px 20px rgba(0, 0, 0, 0.1)',
        'button': '0 4px 12px rgba(248, 159, 90, 0.3)',
        'button-hover': '0 6px 20px rgba(248, 159, 90, 0.4)',
      },
      spacing: {
        'section': '80px',
      },
    },
  },
  plugins: [],
}
export default config
