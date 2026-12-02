// Types de l'API de réservation.

export type Lang = 'fr' | 'en'

/** Demande de réservation validée et nettoyée. */
export interface Reservation {
  lang: Lang
  nom: string
  tel: string
  email: string
  date: string // AAAA-MM-JJ
  heure: string // HH:MM
  personnes: string // « 2 », « 20+ »…
  espace: string
  message: string
}

/** Variables d'environnement lues par l'API (voir .env.example). */
export interface Env {
  RESEND_API_KEY?: string
  MAIL_TO?: string
  MAIL_FROM?: string
  WHATSAPP_TOKEN?: string
  WHATSAPP_PHONE_NUMBER_ID?: string
  WHATSAPP_TO?: string
  WHATSAPP_TEMPLATE?: string
  WHATSAPP_TEMPLATE_LANG?: string
  GRAPH_API_VERSION?: string
}

/** fetch injectable : le vrai fetch en production, un faux dans les tests. */
export type FetchLike = (url: string, init: { method: string; headers: Record<string, string>; body: string }) => Promise<Response>

/** Résultat d'un canal : null = non configuré, true = envoyé, false = échec. */
export type ChannelResult = boolean | null

/** Réponse prête à être renvoyée en JSON. */
export interface ApiResult {
  status: number
  body: { ok: boolean; error?: string }
}
