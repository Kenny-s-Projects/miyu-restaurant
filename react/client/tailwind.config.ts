import type { Config } from 'tailwindcss'

// Couleurs et polices MIYU (reprises du site actuel).
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        miyu: {
          green: '#022d33', // fond principal
          dark: '#011f24', // sections sombres
          gold: '#efc688', // or
          cream: '#f4ecdd', // texte clair / fond fenêtre de réservation
          muted: '#a9b8b6', // texte secondaire
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', '"Segoe UI"', 'sans-serif'],
        script: ['Allura', 'cursive'],
      },
    },
  },
  plugins: [],
} satisfies Config
