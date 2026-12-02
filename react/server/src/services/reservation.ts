// Traitement d'une demande : anti-robots, validation, notification de MIYU (e-mail et/ou WhatsApp),
// puis confirmation au client — seulement si MIYU a bien été prévenu.
import type { ApiResult, Env, FetchLike } from '../types.js'
import { isSpam, langOf, MSG, validate } from '../utils/validation.js'
import { sendConfirmation, sendEmail } from './email.js'
import { sendWhatsApp } from './whatsapp.js'

export async function handleReservation(body: unknown, env: Env = process.env, fetchImpl: FetchLike = fetch): Promise<ApiResult> {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return { status: 400, body: { ok: false, error: MSG.fr.invalid } }
  const data = body as Record<string, unknown>
  const m = MSG[langOf(data)]
  if (isSpam(data)) return { status: 200, body: { ok: true } } // on fait croire au robot que c'est passé

  const { resa, error } = validate(data)
  if (!resa) return { status: 422, body: { ok: false, error } }

  const [email, whatsapp] = await Promise.all([sendEmail(resa, env, fetchImpl), sendWhatsApp(resa, env, fetchImpl)])
  const configured = [email, whatsapp].filter((x) => x !== null)
  if (configured.length === 0) {
    console.error('Aucun canal de notification configuré (RESEND_API_KEY + MAIL_TO, ou WhatsApp)')
    return { status: 503, body: { ok: false, error: m.unavailable } }
  }
  if (!configured.some(Boolean)) return { status: 502, body: { ok: false, error: m.failed } }

  const confirmation = await sendConfirmation(resa, env, fetchImpl)
  console.log('Réservation transmise', {
    date: resa.date,
    heure: resa.heure,
    personnes: resa.personnes,
    espace: resa.espace,
    lang: resa.lang,
    email,
    whatsapp,
    confirmation,
  })
  return { status: 200, body: { ok: true } }
}
