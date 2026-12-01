// WhatsApp automatique via l'API Cloud de Meta (optionnel : actif seulement si WHATSAPP_TOKEN est défini).
// Sans modèle approuvé (WHATSAPP_TEMPLATE), Meta ne livre un message libre que si le destinataire
// a écrit au numéro MIYU dans les 24 dernières heures.
import type { ChannelResult, Env, FetchLike, Reservation } from '../types.js'
import { frDate, list } from '../utils/format.js'

export function buildPayload(to: string, r: Reservation, template?: string, lang = 'fr') {
  if (template) {
    // Ordre des paramètres du modèle « nouvelle_reservation » : nom, téléphone, date, heure, personnes, espace.
    const params = [r.nom, r.tel, frDate(r.date), r.heure, r.personnes, r.espace]
    return {
      messaging_product: 'whatsapp',
      to,
      type: 'template',
      template: {
        name: template,
        language: { code: lang },
        components: [{ type: 'body', parameters: params.map((text) => ({ type: 'text', text })) }],
      },
    }
  }
  const body =
    `*Nouvelle réservation MIYU*\n\n` +
    `Nom : ${r.nom}\n` +
    `Téléphone : ${r.tel}\n` +
    (r.email ? `E-mail : ${r.email}\n` : '') +
    `Date : ${frDate(r.date)} à ${r.heure}\n` +
    `Personnes : ${r.personnes}\n` +
    `Espace : ${r.espace}` +
    (r.message ? `\nDemande : ${r.message}` : '') +
    (r.lang === 'en' ? `\nLangue : anglais` : '')
  return { messaging_product: 'whatsapp', to, type: 'text', text: { preview_url: false, body } }
}

/** Envoie la réservation au(x) numéro(s) WHATSAPP_TO. null si le canal n'est pas configuré. */
export async function sendWhatsApp(r: Reservation, env: Env, fetchImpl: FetchLike): Promise<ChannelResult> {
  const token = env.WHATSAPP_TOKEN
  const phoneId = env.WHATSAPP_PHONE_NUMBER_ID
  const recipients = list(env.WHATSAPP_TO)
    .map((n) => n.replace(/\D/g, ''))
    .filter(Boolean)
  if (!token || !phoneId || recipients.length === 0) return null
  const version = env.GRAPH_API_VERSION || 'v23.0'
  const results = await Promise.all(
    recipients.map(async (to) => {
      try {
        const res = await fetchImpl(`https://graph.facebook.com/${version}/${phoneId}/messages`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify(buildPayload(to, r, env.WHATSAPP_TEMPLATE || undefined, env.WHATSAPP_TEMPLATE_LANG || 'fr')),
        })
        const data = (await res.json().catch(() => ({}))) as { error?: unknown }
        if (!res.ok) console.error('Erreur WhatsApp', to.slice(0, 5) + '…', res.status, JSON.stringify(data?.error ?? data))
        return res.ok
      } catch (e) {
        console.error('Erreur réseau WhatsApp', String(e))
        return false
      }
    }),
  )
  return results.some(Boolean)
}
