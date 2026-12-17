/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: 'rgb(var(--navy-rgb) / <alpha-value>)',
          dark: 'rgb(var(--navy-rgb) / <alpha-value>)',
          light: 'rgb(var(--navy-rgb) / <alpha-value>)',
        },
        gold: {
          DEFAULT: 'rgb(var(--gold-rgb) / <alpha-value>)',
          light: 'rgb(var(--gold-rgb) / <alpha-value>)',
          dark: 'rgb(var(--gold-rgb) / <alpha-value>)',
          ink: 'rgb(var(--gold-rgb) / <alpha-value>)',
        },
        cream: {
          DEFAULT: 'rgb(var(--cream-rgb) / <alpha-value>)',
          light: 'var(--white)',
        },
        offwhite: 'var(--white)',
        teal: {
          DEFAULT: 'rgb(var(--navy-rgb) / <alpha-value>)',
          light: 'rgb(var(--navy-rgb) / <alpha-value>)',
          dark: 'rgb(var(--navy-rgb) / <alpha-value>)',
        },
        charcoal: 'var(--charcoal)',
        muted: 'var(--muted)',
        bordercream: 'var(--border-cream)',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
