// Options de réservation : utilisées par la barre de réservation rapide (Contact) et la fenêtre de réservation.
// Les espaces doivent rester identiques à ceux acceptés par l'API (server/src/utils/validation.ts).

/** Heures proposées dans la fenêtre de réservation. */
export const HOURS = ['12:00', '12:30', '13:00', '13:30', '14:00', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00', '22:30']
/** Heures proposées dans la barre rapide (page Contact). */
export const QUICK_HOURS = ['12:00', '13:00', '19:00', '20:00', '21:00', '22:00']

export const GUESTS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '12', '15', '20+']
export const QUICK_GUESTS = ['1', '2', '3', '4', '5', '6', '8+']

/** Valeur envoyée au serveur (français) ; le libellé affiché passe par t(). */
export const AREAS = ['Table restaurant', 'Salon privé 1', 'Salon privé 2', 'Rooftop Lounge Club']

/** Champs qu'on peut pré-remplir à l'ouverture de la fenêtre. */
export interface BookingDraft {
  nom?: string
  tel?: string
  date?: string
  heure?: string
  personnes?: string
  espace?: string
}
