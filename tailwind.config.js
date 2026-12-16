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
          DEFAULT: 'var(--color-navy)',
          dark: 'var(--color-navy-dark)',
          light: 'var(--color-navy-light)',
        },
        gold: {
          DEFAULT: 'var(--color-gold)',
          light: 'var(--color-gold-light)',
          dark: 'var(--color-gold-dark)',
          ink: 'var(--color-gold-ink)',
        },
        cream: {
          DEFAULT: 'var(--color-cream)',
          light: 'var(--color-cream-light)',
        },
        offwhite: 'var(--color-offwhite)',
        teal: {
          DEFAULT: 'var(--color-teal)',
          light: 'var(--color-teal-light)',
          dark: 'var(--color-teal-dark)',
        },
        charcoal: 'var(--color-charcoal)',
        muted: 'var(--color-muted)',
        bordercream: 'var(--color-border)',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      fontSize: {
        '2.5xl': ['1.625rem', { lineHeight: '2rem' }],
        '3.5xl': ['2rem', { lineHeight: '2.375rem' }],
        '4.5xl': ['2.5rem', { lineHeight: '1.15' }],
      },
      borderWidth: {
        '3': '3px',
      },
      letterSpacing: {
        widest: '0.16em',
        wider: '0.08em',
      },
      borderRadius: {
        xs: '2px',
        control: '6px',
        card: '8px',
        modal: '12px',
      },
      boxShadow: {
        card: '0 1px 3px rgba(11, 31, 58, 0.05), 0 1px 2px rgba(11, 31, 58, 0.03)',
        elevated: '0 8px 24px -4px rgba(11, 31, 58, 0.08), 0 2px 6px -1px rgba(11, 31, 58, 0.04)',
        modal: '0 24px 60px -12px rgba(10, 10, 14, 0.35)',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
