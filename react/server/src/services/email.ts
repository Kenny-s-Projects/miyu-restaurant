// E-mails via Resend : notification à MIYU et confirmation au client (français ou anglais).
import type { ChannelResult, Env, FetchLike, Reservation } from '../types.js'
import { enDateLong, esc, frDate, frDateLong, list, personnesLabel } from '../utils/format.js'
import { PHONE_FALLBACK } from '../utils/validation.js'

const RESEND_URL = 'https://api.resend.com/emails'
const DEFAULT_FROM = 'MIYU Réservations <onboarding@resend.dev>'
const ADDRESS = 'K Galerie, Avenue François Charles, Centre-ville · Pointe-Noire'
const ESPACE_EN: Record<string, string> = {
  'Table restaurant': 'Restaurant table',
  'Salon privé 1': 'Private lounge 1',
  'Salon privé 2': 'Private lounge 2',
  'Rooftop Lounge Club': 'Rooftop Lounge Club',
}

export interface EmailPayload {
  from: string
  to: string[]
  subject: string
  html: string
  text: string
  reply_to?: string
}

// Tableau HTML commun aux deux e-mails.
const htmlRows = (rows: [string, string][]) =>
  rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:9px 0;border-bottom:1px solid #eee3cf;color:#6b5a3a;width:40%;vertical-align:top">${esc(k)}</td>` +
        `<td style="padding:9px 0;border-bottom:1px solid #eee3cf;font-weight:bold;white-space:pre-line">${esc(v)}</td></tr>`,
    )
    .join('\n')

const layout = (lang: string, inner: string, footer: string) => `<!doctype html><html lang="${lang}"><body style="margin:0;padding:24px;background:#f4ecdd;font-family:Arial,Helvetica,sans-serif;color:#022d33">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden">
<tr><td style="background:#022d33;padding:22px 28px;color:#efc688;font-size:20px;letter-spacing:6px">MÌYǓ</td></tr>
${inner}
</table>
<p style="text-align:center;font-size:12px;color:#6b5a3a">${footer}</p>
</body></html>`

/** E-mail envoyé à MIYU pour chaque demande. */
export function buildEmail(r: Reservation, { from, to }: { from: string; to: string[] }): EmailPayload {
  const subject = `Nouvelle réservation — ${r.nom}, ${frDate(r.date)} à ${r.heure} (${personnesLabel(r.personnes)})`
  const rows: [string, string][] = [
    ['Nom', r.nom],
    ['Téléphone', r.tel],
    ['E-mail', r.email || '—'],
    ['Date', `${frDateLong(r.date)} à ${r.heure}`],
    ['Personnes', personnesLabel(r.personnes)],
    ['Espace', r.espace],
  ]
  if (r.message) rows.push(['Demande particulière', r.message])
  if (r.lang === 'en') rows.push(['Langue', 'Anglais (réservation faite sur la version anglaise du site)'])
  const waLink = `https://wa.me/${r.tel.replace(/\D/g, '')}`
  const text =
    `Nouvelle demande de réservation reçue sur le site MIYU.\n\n` +
    rows.map(([k, v]) => `${k} : ${v}`).join('\n') +
    `\n\nRépondre au client sur WhatsApp : ${waLink}` +
    (r.email ? `\nOu répondez directement à cet e-mail.` : '')
  const html = layout(
    'fr',
    `<tr><td style="padding:26px 28px 6px"><p style="margin:0 0 4px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#9a6f3c">Nouvelle réservation</p>
<h1 style="margin:0;font-size:22px;font-weight:bold;color:#022d33">${esc(r.nom)} · ${esc(frDate(r.date))} à ${esc(r.heure)}</h1></td></tr>
<tr><td style="padding:14px 28px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:15px">
${htmlRows(rows)}
</table></td></tr>
<tr><td style="padding:10px 28px 28px"><a href="${esc(waLink)}" style="display:inline-block;background:#022d33;color:#efc688;text-decoration:none;font-weight:bold;padding:12px 20px;border-radius:999px">Répondre sur WhatsApp</a>
${r.email ? `<p style="margin:14px 0 0;font-size:13px;color:#6b5a3a">Vous pouvez aussi répondre directement à cet e-mail : la réponse ira au client.</p>` : ''}</td></tr>`,
    'Envoyé automatiquement par le site MIYU · Pointe-Noire',
  )
  return { from, to, subject, html, text, ...(r.email ? { reply_to: r.email } : {}) }
}

/** E-mail de confirmation envoyé au client, dans sa langue. */
export function buildConfirmation(r: Reservation, { from, replyTo }: { from: string; replyTo?: string }): EmailPayload {
  const en = r.lang === 'en'
  const first = r.nom.split(' ')[0]
  const t = en
    ? {
        subject: `MIYU — we have received your booking request for ${enDateLong(r.date)}`,
        kicker: 'Booking request received',
        hello: `Hello ${first},`,
        intro: 'Thank you for choosing MIYU. We have received your booking request:',
        labels: ['Date', 'Time', 'Guests', 'Area', 'Special request'],
        date: enDateLong(r.date),
        guests: r.personnes === '1' ? '1 guest' : `${r.personnes} guests`,
        espace: ESPACE_EN[r.espace] ?? r.espace,
        next: `Our team will confirm your table shortly by WhatsApp or phone on ${r.tel}.`,
        change: `To change or cancel, simply reply to this email or call us on ${PHONE_FALLBACK}.`,
        bye: 'See you soon at MIYU,',
        team: 'The MIYU team',
      }
    : {
        subject: `MIYU — nous avons bien reçu votre demande de réservation du ${frDateLong(r.date)}`,
        kicker: 'Demande de réservation reçue',
        hello: `Bonjour ${first},`,
        intro: "Merci d'avoir choisi MIYU. Nous avons bien reçu votre demande de réservation :",
        labels: ['Date', 'Heure', 'Personnes', 'Espace', 'Demande particulière'],
        date: frDateLong(r.date),
        guests: personnesLabel(r.personnes),
        espace: r.espace,
        next: `Notre équipe vous confirme la table très vite par WhatsApp ou par téléphone au ${r.tel}.`,
        change: `Pour modifier ou annuler, répondez simplement à cet e-mail ou appelez-nous au ${PHONE_FALLBACK}.`,
        bye: 'À très bientôt chez MIYU,',
        team: "L'équipe MIYU",
      }
  const rows: [string, string][] = [
    [t.labels[0], t.date],
    [t.labels[1], r.heure],
    [t.labels[2], t.guests],
    [t.labels[3], t.espace],
  ]
  if (r.message) rows.push([t.labels[4], r.message])
  const text =
    `${t.hello}\n\n${t.intro}\n\n` +
    rows.map(([k, v]) => `${k} : ${v}`).join('\n') +
    `\n\n${t.next}\n${t.change}\n\n${t.bye}\n${t.team}\n${ADDRESS}`
  const html = layout(
    en ? 'en' : 'fr',
    `<tr><td style="padding:26px 28px 4px"><p style="margin:0 0 4px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#9a6f3c">${esc(t.kicker)}</p>
<p style="margin:14px 0 6px;font-size:16px">${esc(t.hello)}</p><p style="margin:0;font-size:15px;line-height:1.6">${esc(t.intro)}</p></td></tr>
<tr><td style="padding:14px 28px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:15px">
${htmlRows(rows)}
</table></td></tr>
<tr><td style="padding:8px 28px 28px;font-size:15px;line-height:1.6"><p style="margin:0 0 10px">${esc(t.next)}</p><p style="margin:0 0 18px;color:#3e5a5d">${esc(t.change)}</p>
<p style="margin:0">${esc(t.bye)}<br><strong>${esc(t.team)}</strong></p></td></tr>`,
    `MIYU Restaurant &amp; Lounge Bar · ${esc(ADDRESS)} · ${esc(PHONE_FALLBACK)}`,
  )
  return { from, to: [r.email], subject: t.subject, html, text, ...(replyTo ? { reply_to: replyTo } : {}) }
}

async function post(fetchImpl: FetchLike, key: string, payload: EmailPayload, label: string): Promise<boolean> {
  try {
    const res = await fetchImpl(RESEND_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) console.error(`Erreur ${label} (Resend)`, res.status, JSON.stringify(data))
    return res.ok
  } catch (e) {
    console.error(`Erreur réseau ${label}`, String(e))
    return false
  }
}

/** Notifie MIYU. null si Resend n'est pas configuré. */
export async function sendEmail(r: Reservation, env: Env, fetchImpl: FetchLike): Promise<ChannelResult> {
  const to = list(env.MAIL_TO)
  if (!env.RESEND_API_KEY || to.length === 0) return null
  return post(fetchImpl, env.RESEND_API_KEY, buildEmail(r, { from: env.MAIL_FROM || DEFAULT_FROM, to }), 'e-mail')
}

/** Confirmation au client. null si Resend n'est pas configuré ou sans e-mail client. */
export async function sendConfirmation(r: Reservation, env: Env, fetchImpl: FetchLike): Promise<ChannelResult> {
  if (!env.RESEND_API_KEY || !r.email) return null
  const payload = buildConfirmation(r, { from: env.MAIL_FROM || DEFAULT_FROM, replyTo: list(env.MAIL_TO)[0] })
  return post(fetchImpl, env.RESEND_API_KEY, payload, 'e-mail de confirmation')
}
