// Vérification des champs de réservation et messages d'erreur (français / anglais).
import type { Lang, Reservation } from '../types.js'

export const ESPACES = ['Table restaurant', 'Salon privé 1', 'Salon privé 2', 'Rooftop Lounge Club']
export const PHONE_FALLBACK = '+242 05 773 9999'

export const MSG = {
  fr: {
    invalid: 'Requête invalide.',
    nom: "Merci d'indiquer votre nom.",
    tel: "Merci d'indiquer un numéro de téléphone valide.",
    email: "L'adresse e-mail n'est pas valide.",
    emailRequired: "Merci d'indiquer votre e-mail pour recevoir la confirmation.",
    date: 'Merci de choisir une date.',
    past: 'La date choisie est déjà passée.',
    heure: 'Merci de choisir une heure.',
    personnes: 'Nombre de personnes invalide.',
    espace: 'Espace invalide.',
    unavailable: `Service de réservation indisponible. Appelez-nous au ${PHONE_FALLBACK}.`,
    failed: `La réservation n'a pas pu être transmise. Appelez-nous au ${PHONE_FALLBACK}.`,
    tooMany: 'Trop de demandes. Réessayez dans quelques minutes ou appelez-nous.',
  },
  en: {
    invalid: 'Invalid request.',
    nom: 'Please enter your name.',
    tel: 'Please enter a valid phone number.',
    email: 'This email address is not valid.',
    emailRequired: 'Please enter your email to receive the confirmation.',
    date: 'Please choose a date.',
    past: 'The selected date has already passed.',
    heure: 'Please choose a time.',
    personnes: 'Invalid number of guests.',
    espace: 'Invalid area.',
    unavailable: `Booking service unavailable. Please call us on ${PHONE_FALLBACK}.`,
    failed: `Your booking could not be sent. Please call us on ${PHONE_FALLBACK}.`,
    tooMany: 'Too many requests. Please try again in a few minutes or call us.',
  },
} as const

type Body = Record<string, unknown> | null | undefined

export const langOf = (body: Body): Lang => (body?.lang === 'en' ? 'en' : 'fr')

// Retire les caractères de contrôle, réduit les espaces et coupe à la longueur maximale.
const clean = (v: unknown, max = 80) =>
  String(v ?? '')
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .trim()
    .slice(0, max)
const oneLine = (v: unknown, max: number) => clean(v, max).replace(/\s+/g, ' ')

/** Champ piège « site » : invisible pour un humain, rempli par les robots. */
export const isSpam = (body: Body) => Boolean(oneLine(body?.site, 200))

/** Valide une demande. `now` est injectable pour les tests. */
export function validate(body: Body, now = Date.now()): { resa: Reservation; error?: undefined } | { resa?: undefined; error: string } {
  const lang = langOf(body)
  const m = MSG[lang]
  const resa: Reservation = {
    lang,
    nom: oneLine(body?.nom, 60),
    tel: oneLine(body?.tel, 25),
    email: oneLine(body?.email, 120).toLowerCase(),
    date: oneLine(body?.date, 10),
    heure: oneLine(body?.heure, 5),
    personnes: oneLine(body?.personnes, 3),
    espace: oneLine(body?.espace, 20),
    message: clean(body?.message, 500).replace(/\n{3,}/g, '\n\n'),
  }
  if (resa.nom.length < 2) return { error: m.nom }
  if (resa.tel.replace(/\D/g, '').length < 8) return { error: m.tel }
  if (!resa.email) return { error: m.emailRequired }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(resa.email)) return { error: m.email }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(resa.date)) return { error: m.date }
  const today = new Date(now + 3600_000).toISOString().slice(0, 10) // heure de Pointe-Noire (UTC+1)
  if (resa.date < today) return { error: m.past }
  if (!/^\d{2}:\d{2}$/.test(resa.heure)) return { error: m.heure }
  if (!/^\d{1,2}\+?$/.test(resa.personnes)) return { error: m.personnes }
  if (!ESPACES.includes(resa.espace)) return { error: m.espace }
  return { resa }
}
