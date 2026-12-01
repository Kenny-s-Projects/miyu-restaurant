import type { LoungeEvent, Photo } from '../types'

// Soirées du lounge et du rooftop (page Lounge, masquée pour l'instant).
export const events: LoungeEvent[] = [
  {
    title: 'L’heure d’or · Happy Hour',
    when: 'Mar · Mer · Jeu · Dim · 16h–19h',
    description: '1+1 : un acheté, un offert, de 16h à 19h. Sur réservation.',
    image: '/images/happy-hour.jpg',
    alt: 'Affiche L’heure d’or, Happy Hour',
  },
  {
    title: 'Wagyu & Vin',
    when: 'Tous les mercredis',
    description: 'Déjeuner et dîner spécial : wagyu marbre 9 accompagné d\'un verre de vin.',
    image: '/images/wagyu.webp',
    alt: 'Affiche Wagyu & Vin',
  },
  {
    title: 'After Work · Rooftop 1+1',
    when: 'Tous les vendredis',
    description: 'Une bouteille achetée, une bouteille offerte, sur le rooftop.',
    image: '/images/afterwork.webp',
    alt: 'Affiche After Work Rooftop Party',
  },
  {
    title: 'Champagne Night',
    when: 'Soirées spéciales · 22h00',
    description: 'Ambiance élégante et atmosphère exclusive au rooftop. Ladies Night : [JOUR & CONDITIONS].',
    image: '/images/champagne.webp',
    alt: 'Affiche Champagne Night Rooftop Vibes',
  },
]

// Diaporama de la page Lounge.
export const loungeSlides: Photo[] = [
  { src: '/images/lounge-1.jpg', alt: 'Soirée dansante au lounge, bar et bouteilles illuminés en vert' },
  { src: '/images/lounge-2.jpg', alt: 'Le rooftop plein de monde sous les lumières colorées' },
  { src: '/images/lounge-3.jpg', alt: 'Service d’une bouteille avec cierge magique' },
  { src: '/images/lounge-4.jpg', alt: 'Soirée sur le rooftop, serveurs en tenue MIYU' },
]
