import type { Config } from 'tailwindcss'

// Couleurs, polices et motifs MIYU (repris du site actuel).
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        miyu: {
          green: '#022d33', // fond principal
          dark: '#011f24', // sections sombres
          gold: '#efc688', // or
          'gold-light': '#fff1d6', // or au survol
          cream: '#f4ecdd', // titres / fond fenêtre de réservation
          ink: '#e9e2d4', // texte courant
          soft: '#c9d2cf', // paragraphes
          muted: '#a9b8b6', // texte secondaire
          footer: '#8fa3a1',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', '"Avenir Next"', '"Segoe UI"', 'sans-serif'],
        script: ['Allura', 'cursive'],
      },
      maxWidth: { site: '1240px' },
      borderColor: {
        gold: {
          10: 'rgba(239,198,136,0.10)',
          16: 'rgba(239,198,136,0.16)',
          20: 'rgba(239,198,136,0.18)',
          25: 'rgba(239,198,136,0.25)',
          30: 'rgba(239,198,136,0.30)',
          45: 'rgba(239,198,136,0.45)',
          55: 'rgba(239,198,136,0.55)',
        },
      },
      boxShadow: { lift: '0 22px 44px rgba(0,0,0,0.35)' },
    },
  },
  plugins: [],
} satisfies Config
