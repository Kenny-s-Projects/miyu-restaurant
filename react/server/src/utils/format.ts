// Mise en forme des dates, nombres de personnes et listes pour les e-mails et WhatsApp.

const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi']
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
const DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

const parts = (iso: string) => iso.split('-').map(Number) as [number, number, number]
const weekday = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d)).getUTCDay()

/** « 2026-11-07 » → « 07/11/2026 » */
export function frDate(iso: string): string {
  const [y, m, d] = parts(iso)
  return `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`
}

/** « 2026-11-07 » → « samedi 7 novembre 2026 » */
export function frDateLong(iso: string): string {
  const [y, m, d] = parts(iso)
  return `${JOURS[weekday(y, m, d)]} ${d} ${MOIS[m - 1]} ${y}`
}

/** « 2026-11-07 » → « Saturday 7 November 2026 » */
export function enDateLong(iso: string): string {
  const [y, m, d] = parts(iso)
  return `${DAYS_EN[weekday(y, m, d)]} ${d} ${MONTHS_EN[m - 1]} ${y}`
}

export const personnesLabel = (p: string) => (p === '1' ? '1 personne' : `${p} personnes`)

/** Échappe le HTML (les données du client sont insérées dans les e-mails). */
export const esc = (s: string) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

/** « a@x.com, b@y.com » → ['a@x.com', 'b@y.com'] */
export const list = (v?: string) =>
  String(v ?? '')
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean)
