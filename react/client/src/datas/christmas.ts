// Saison de Noël 2026 : bandeau du haut, neige, vidéo du héro et section « Noël chez MIYU » de l'accueil.
// Pour tout retirer après les fêtes : passer `enabled` à false (puis rebuild).

export const christmas = {
  enabled: true,
  /** Début du dîner de Noël (heure de Pointe-Noire, UTC+1) : sert au compte à rebours. */
  countdownTo: '2026-12-25T19:00:00+01:00',
  /** Date limite de réservation affichée dans le bandeau et la section. */
  bookBefore: 'Réservez avant le 20 Déc',
}

/** Bandeau rouge en haut de toutes les pages. */
export const banner = {
  label: 'Special Christmas 25 & 26 Déc',
  text: '45.000 F / personne · Kir Royal + Mimosa offerts · Réservez avant le 20 Déc',
  /** Version courte sur téléphone. */
  short: '45.000 F / personne',
}

/** Événement principal : dîner de Noël des 25 et 26 décembre. */
export const noelDinner = {
  kicker: 'Événement principal',
  badge: 'Le Grand Soir · Places limitées',
  title: 'Special Christmas · 25 & 26 décembre 2026',
  price: '45.000 CFA par personne',
  description: 'Kir Royal + Mimosa de bienvenue offerts avec chaque menu. Ambiance dorée, sapins dorés.',
  image: '/images/noel-table.jpg',
  alt: 'Table de Noël dressée chez MIYU : bougies, verres en cristal et décor doré',
  cta: 'Je réserve Noël · 45.000 F',
  date: '2026-12-25',
}

/** Brunch du soir du 27 décembre : liste d'attente envoyée sur WhatsApp. */
export const brunch = {
  kicker: '27 Déc · 18h00 · Liste d’attente',
  title: 'Christmas & New Year Brunch',
  description: 'Le Brunch du soir, comme nulle part ailleurs à Pointe-Noire. Places très limitées, un seul service. Prix révélé très bientôt.',
  cta: 'Je veux ma place · Liste d’attente',
}

/** Programme de la journée du 25 décembre. */
export const noelDay = {
  kicker: '25 décembre 2026 · Programme complet',
  title: 'Journée Noël Ensemble',
  cta: 'Je veux vivre la journée complète',
  steps: [
    {
      when: '13h',
      title: 'Mini-Chef MIYU',
      description: 'Vos enfants apprennent à rouler un maki avec le chef. Atelier de 30 minutes, photo offerte.',
    },
    {
      when: '20h',
      title: 'Soirée Japon x Congo',
      description: 'DJ, quiz MIYU et compte à rebours sur le rooftop.',
    },
  ],
}
