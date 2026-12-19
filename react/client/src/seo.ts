// Titres, descriptions et balises d'aperçu de chaque page, en français et en anglais.
// Utilisé au build par scripts/prerender.ts (HTML de chaque page) et dans le navigateur par components/layout/Seo.tsx.
import type { Lang } from './types'
import { contact } from './datas/contact'

export const SITE = 'https://miyurestaurant.com'

export interface PageMeta {
  title: string
  description: string
  /** true : page masquée, non indexée par les moteurs de recherche */
  noindex?: boolean
}

export const PAGES: Record<string, Record<Lang, PageMeta>> = {
  '/': {
    fr: {
      title: 'MIYU — Restaurant & Lounge Bar à Pointe-Noire',
      description:
        'MIYU, restaurant japonais et pan-asiatique, lounge bar et rooftop au cœur de Pointe-Noire. Sushis, grillades, cocktails et soirées. Réservez votre table en ligne.',
    },
    en: {
      title: 'MIYU — Restaurant & Lounge Bar in Pointe-Noire',
      description:
        'MIYU, Japanese and pan-Asian restaurant, lounge bar and rooftop in the heart of Pointe-Noire. Sushi, grills, cocktails and nights out. Book your table online.',
    },
  },
  '/menu': {
    fr: {
      title: 'La carte — MIYU Restaurant & Lounge Bar, Pointe-Noire',
      description:
        'Les menus de MIYU : sushis, makis, cuisine thaïe et sichuanaise, grillades, carte des vins, cocktails et spiritueux. Menus complets en PDF.',
    },
    en: {
      title: 'Menu — MIYU Restaurant & Lounge Bar, Pointe-Noire',
      description:
        "MIYU's menus: sushi, maki, Thai and Sichuan cuisine, grills, wine list, cocktails and spirits. Full menus in PDF.",
    },
  },
  '/contact': {
    fr: {
      title: 'Contact & réservation — MIYU, Pointe-Noire',
      description: `Réservez une table ou écrivez-nous : K Galerie, avenue François Charles, Pointe-Noire. ${contact.phone} · ${contact.email}.`,
    },
    en: {
      title: 'Contact & booking — MIYU, Pointe-Noire',
      description: `Book a table or write to us: K Galerie, avenue François Charles, Pointe-Noire. ${contact.phone} · ${contact.email}.`,
    },
  },
  '/commander': {
    fr: {
      title: 'Commander en ligne — MIYU, Pointe-Noire',
      description: 'Commandez les plats, cocktails et bouteilles de MIYU sur WhatsApp, de 12h à 23h. À emporter ou livré, livraison offerte à Pointe-Noire.',
    },
    en: {
      title: 'Order online — MIYU, Pointe-Noire',
      description: "Order MIYU's dishes, cocktails and bottles on WhatsApp, from 12 pm to 11 pm. Pick-up or delivery, free delivery in Pointe-Noire.",
    },
  },
  '/lounge': {
    fr: { title: 'Lounge & Rooftop — MIYU, Pointe-Noire', description: 'Cocktails signature, grandes bouteilles et soirées au rooftop de MIYU.', noindex: true },
    en: { title: 'Lounge & Rooftop — MIYU, Pointe-Noire', description: 'Signature cocktails, large bottles and rooftop nights at MIYU.', noindex: true },
  },
}

/** Adresse d'une page dans une langue : ('/menu', 'en') → '/en/menu' */
export const localPath = (path: string, lang: Lang) => (lang === 'en' ? (path === '/' ? '/en/' : '/en' + path) : path)

/** Page (sans préfixe de langue) et langue d'une adresse : '/en/menu' → ['/menu', 'en'] */
export function pageOf(pathname: string): [string, Lang] {
  const lang: Lang = /^\/en(\/|$)/.test(pathname) ? 'en' : 'fr'
  const bare = (pathname.replace(/^\/en(?=\/|$)/, '') || '/').replace(/(.)\/$/, '$1')
  return [PAGES[bare] ? bare : '/', lang]
}

/** Balises du <head> d'une page (pré-rendu). */
export function headTags(path: string, lang: Lang): string {
  const meta = PAGES[path][lang]
  const url = SITE + localPath(path, lang)
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}">`,
    meta.noindex ? '<meta name="robots" content="noindex, nofollow">' : `<link rel="canonical" href="${url}">`,
    ...(meta.noindex
      ? []
      : [
          `<link rel="alternate" hreflang="fr" href="${SITE + localPath(path, 'fr')}">`,
          `<link rel="alternate" hreflang="en" href="${SITE + localPath(path, 'en')}">`,
          `<link rel="alternate" hreflang="x-default" href="${SITE + localPath(path, 'fr')}">`,
        ]),
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="MIYU">',
    `<meta property="og:locale" content="${lang === 'fr' ? 'fr_FR' : 'en_US'}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:title" content="${esc(meta.title)}">`,
    `<meta property="og:description" content="${esc(meta.description)}">`,
    `<meta property="og:image" content="${SITE}/icons/og-image.jpg">`,
    '<meta property="og:image:type" content="image/jpeg">',
    '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${lang === 'fr' ? 'Monogramme doré MIYU sur fond vert' : 'Gold MIYU monogram on a green background'}">`,
    '<meta name="twitter:card" content="summary_large_image">',
  ]
  // Fiche « Restaurant » pour Google (accueil seulement).
  if (path === '/') {
    const ld = {
      '@context': 'https://schema.org',
      '@type': 'Restaurant',
      name: 'MIYU Restaurant & Lounge Bar',
      url: SITE + '/',
      image: SITE + '/icons/og-image.jpg',
      telephone: contact.phone,
      email: contact.email,
      servesCuisine: ['Japonaise', 'Pan-asiatique'],
      acceptsReservations: true,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'K Galerie, Bloc n° 145.205, Avenue François Charles, Centre-ville',
        addressLocality: 'Pointe-Noire',
        addressCountry: 'CG',
      },
      sameAs: [contact.instagram, contact.facebook],
    }
    tags.push(`<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`)
  }
  return tags.join('\n    ')
}
