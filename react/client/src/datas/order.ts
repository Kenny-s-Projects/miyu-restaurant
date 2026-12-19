// Réglages de la commande en ligne (réponses de l'équipe MIYU, 18/12/2026).

export const ordering = {
  /** Heures d'ouverture des commandes, heure de Pointe-Noire (UTC+1) : de 12h00 à 23h00. */
  openHour: 12,
  closeHour: 23,
  /** Numéro WhatsApp qui reçoit les commandes (gérant). */
  whatsapp: '242057739999',
}

/** Heure de Pointe-Noire (0-23), quel que soit le fuseau du visiteur. */
export const pointeNoireHour = (now = Date.now()) => new Date(now + 3600e3).getUTCHours()

export const isOrderingOpen = (now = Date.now()) => {
  const h = pointeNoireHour(now)
  return h >= ordering.openHour && h < ordering.closeHour
}

/** 12000 → « 12 000 » */
export const fcfa = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
