import { useEffect, useRef, useState, type FormEvent } from 'react'
import { m } from 'motion/react'
import { AREAS, GUESTS, HOURS, type BookingDraft } from '../../datas/booking'
import { contact } from '../../datas/contact'
import { useTranslation } from '../../i18n/useTranslation'

interface Props {
  /** null = fenêtre fermée ; objet = ouverte (éventuellement pré-remplie). */
  draft: BookingDraft | null
  onClose: () => void
}

const EMPTY = { nom: '', tel: '', email: '', date: '', heure: '20:00', personnes: '2', espace: AREAS[0], message: '', site: '' }
type Form = typeof EMPTY

// Date du jour à Pointe-Noire (UTC+1), au format AAAA-MM-JJ.
const today = () => new Date(Date.now() + 3600e3).toISOString().slice(0, 10)
const frDate = (iso: string) => iso.split('-').reverse().join('/')

// Message WhatsApp pré-rempli envoyé au gérant (toujours en français, c'est MIYU qui le lit).
function waLink(f: Form, lang: string) {
  const lines = [
    'Nouvelle réservation MIYU (site web)',
    'Nom : ' + f.nom,
    'Téléphone : ' + f.tel,
    f.email && 'E-mail : ' + f.email,
    'Date : ' + frDate(f.date) + ' à ' + f.heure,
    'Personnes : ' + f.personnes,
    'Espace : ' + f.espace,
    f.message && 'Demande particulière : ' + f.message,
    'Langue du client : ' + (lang === 'en' ? 'anglais' : 'français'),
  ].filter(Boolean)
  return `https://wa.me/${contact.whatsappManager}?text=${encodeURIComponent(lines.join('\n'))}`
}

const label = 'text-xs font-semibold uppercase tracking-[0.16em] text-[#3e5a5d] md:text-[11px]'
const field =
  'box-border min-h-12 w-full rounded-xl border border-[#c8b893] bg-[#fffaf0] px-3.5 font-sans text-[15px] text-miyu-green focus:outline focus:outline-2 focus:outline-offset-1 focus:outline-miyu-green'

/**
 * Fenêtre de réservation. Au clic sur « Envoyer la demande » :
 * 1. vérification du formulaire ;
 * 2. envoi à l'API (e-mail à MIYU + confirmation au client) ;
 * 3. dans tous les cas (sauf données refusées), ouverture de WhatsApp vers le gérant avec le message rempli,
 *    et écran « Merci » (texte différent si l'e-mail n'a pas pu partir).
 */
export default function ReservationModal({ draft, onClose }: Props) {
  const { t, lang } = useTranslation()
  const [f, setF] = useState<Form>(EMPTY)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState<null | { emailOk: boolean; text: string }>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const lastFocus = useRef<Element | null>(null)
  const isOpen = draft !== null

  // Ouverture : pré-remplissage, focus sur le premier champ utile, page bloquée derrière.
  useEffect(() => {
    if (!draft) return
    lastFocus.current = document.activeElement
    setF((prev) => ({
      ...prev,
      ...Object.fromEntries(Object.entries(draft).filter(([, v]) => v)),
      heure: draft.heure && HOURS.includes(draft.heure) ? draft.heure : prev.heure,
      personnes: draft.personnes && GUESTS.includes(draft.personnes) ? draft.personnes : prev.personnes,
      espace: draft.espace && AREAS.includes(draft.espace) ? draft.espace : prev.espace,
    }))
    setError('')
    setDone(null)
    document.documentElement.style.overflow = 'hidden'
    const id = draft.nom ? (draft.date ? 'mr-tel' : 'mr-date') : 'mr-nom'
    setTimeout(() => document.getElementById(id)?.focus(), 30)
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [draft])

  const close = () => {
    onClose()
    if (lastFocus.current instanceof HTMLElement) lastFocus.current.focus()
  }

  // Échap ferme ; Tab reste dans la fenêtre.
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
      }
      if (e.key === 'Tab' && boxRef.current) {
        const items = [...boxRef.current.querySelectorAll<HTMLElement>('button, input, select, textarea')].filter(
          (el) => !el.hasAttribute('disabled') && el.offsetParent !== null && el.tabIndex !== -1,
        )
        if (!items.length) return
        const first = items[0], last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) (e.preventDefault(), last.focus())
        else if (!e.shiftKey && document.activeElement === last) (e.preventDefault(), first.focus())
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  if (!isOpen) return null

  const set = (k: keyof Form) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value })

  const check = (): [keyof Form, string] | null => {
    if (f.nom.trim().length < 2) return ['nom', t("Merci d'indiquer votre nom.")]
    if (f.tel.replace(/\D/g, '').length < 8) return ['tel', t("Merci d'indiquer un numéro de téléphone valide.")]
    if (!f.email.trim()) return ['email', t("Merci d'indiquer votre e-mail pour recevoir la confirmation.")]
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) return ['email', t("L'adresse e-mail n'est pas valide.")]
    if (!f.date) return ['date', t('Merci de choisir une date.')]
    if (f.date < today()) return ['date', t('La date choisie est déjà passée.')]
    return null
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (busy) return
    const bad = check()
    if (bad) {
      setError(bad[1])
      document.getElementById('mr-' + bad[0])?.focus()
      return
    }
    const data = { ...f, nom: f.nom.trim(), tel: f.tel.trim(), email: f.email.trim(), message: f.message.trim(), lang }
    // L'onglet WhatsApp est ouvert tout de suite (dans le clic), sinon le navigateur le bloque.
    const wa = data.site ? null : window.open('', '_blank')
    if (wa) {
      try {
        wa.opener = null
        wa.document.title = 'WhatsApp'
        wa.document.body.textContent = t('Ouverture de WhatsApp…')
      } catch {
        /* onglet d'un autre domaine : rien à écrire */
      }
    }
    const url = waLink(data, lang)
    const finish = (emailOk: boolean) => {
      const guests = lang === 'en' ? (data.personnes === '1' ? '1 guest' : `${data.personnes} guests`) : data.personnes === '1' ? '1 personne' : `${data.personnes} personnes`
      const area = t(data.espace)
      const text = !emailOk
        ? t('Votre demande est prête dans WhatsApp : appuyez sur « Envoyer » pour la transmettre à MIYU. Notre équipe vous confirme la table rapidement.')
        : lang === 'en'
          ? `Your request for ${guests} on ${frDate(data.date)} at ${data.heure} (${area}) has been received. A confirmation has just been sent to ${data.email}.`
          : `Votre demande pour ${guests}, le ${frDate(data.date)} à ${data.heure} (${area}), est bien reçue. Une confirmation vient de vous être envoyée à ${data.email}.`
      setDone({ emailOk, text })
      setF((prev) => ({ ...prev, message: '' }))
      if (wa && !wa.closed) wa.location.href = url
      else if (!data.site) window.location.href = url // fenêtre bloquée : on y va dans cet onglet
    }

    setBusy(true)
    setError('')
    fetch('/api/reservation', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      .then(async (r) => ({ status: r.status, body: (await r.json().catch(() => ({ ok: false }))) as { ok?: boolean; error?: string } }))
      .then(({ status, body }) => {
        // Données refusées par le serveur (422) : le visiteur corrige le formulaire, WhatsApp est refermé.
        if (!body.ok && status === 422) {
          wa?.close()
          setError(body.error || t("La demande n'a pas pu être envoyée. Appelez-nous au") + ' ' + contact.phone + '.')
          return
        }
        // E-mail parti ou non (service indisponible, réseau…) : la demande part dans tous les cas par WhatsApp.
        finish(Boolean(body.ok))
      })
      .catch(() => finish(false))
      .finally(() => setBusy(false))
  }

  return (
    <m.div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-[rgba(1,20,23,0.72)] p-4 backdrop-blur-[3px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <m.div
        ref={boxRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="mr-title"
        className="relative max-h-[calc(100vh-32px)] w-full max-w-[620px] overflow-auto rounded-[22px] bg-miyu-cream font-sans text-miyu-green shadow-[0_30px_70px_rgba(0,0,0,0.45)]"
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <button
          type="button"
          onClick={close}
          aria-label={t('Fermer')}
          className="absolute right-3.5 top-3.5 h-11 w-11 cursor-pointer rounded-full border-0 bg-transparent text-[28px] leading-none text-miyu-gold hover:bg-[rgba(239,198,136,0.14)]"
        >
          ×
        </button>
        <div className="rounded-t-[22px] bg-miyu-green px-5 pb-1.5 pt-6 text-miyu-cream md:px-[30px] md:pb-2 md:pt-7">
          <p className="m-0 mb-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-miyu-gold">MIYU · Pointe-Noire</p>
          <h2 id="mr-title" className="m-0 mb-[18px] font-serif text-[28px] font-medium leading-[1.05] md:text-[34px]">
            {t('Réserver une table')}
          </h2>
        </div>

        {done ? (
          <m.div role="status" className="px-[30px] pb-9 pt-[34px] text-center" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
            <h3 className="m-0 mb-2.5 font-serif text-[32px] font-semibold">{t('Merci !')}</h3>
            <p className="mx-auto mb-[22px] mt-0 max-w-[440px] text-base leading-relaxed text-[#3e5a5d]">{done.text}</p>
            <button type="button" onClick={close} className="btn-gold min-h-[54px] cursor-pointer rounded-full border-0 px-[34px] font-sans text-sm font-semibold uppercase tracking-[0.14em]">
              {t('Fermer')}
            </button>
          </m.div>
        ) : (
          <form noValidate onSubmit={submit} className="grid grid-cols-1 gap-x-[18px] gap-y-4 p-5 md:grid-cols-2 md:px-[30px] md:pb-7 md:pt-6">
            <div className="flex min-w-0 flex-col gap-1.5">
              <label htmlFor="mr-nom" className={label}>{t('Nom')}</label>
              <input id="mr-nom" autoComplete="name" maxLength={60} value={f.nom} onChange={set('nom')} className={field} />
            </div>
            <div className="flex min-w-0 flex-col gap-1.5">
              <label htmlFor="mr-tel" className={label}>{t('Téléphone (WhatsApp)')}</label>
              <input id="mr-tel" type="tel" autoComplete="tel" placeholder="+242 …" maxLength={25} value={f.tel} onChange={set('tel')} className={field} />
            </div>
            <div className="flex min-w-0 flex-col gap-1.5 md:col-span-2">
              <label htmlFor="mr-email" className={label}>
                {t('E-mail')} <span className="font-normal normal-case tracking-normal text-[#6b7f80]">{t('(pour la confirmation)')}</span>
              </label>
              <input id="mr-email" type="email" autoComplete="email" maxLength={120} value={f.email} onChange={set('email')} className={field} />
            </div>
            <div className="flex min-w-0 flex-col gap-1.5">
              <label htmlFor="mr-date" className={label}>{t('Date')}</label>
              <input id="mr-date" type="date" min={today()} value={f.date} onChange={set('date')} className={field} />
            </div>
            <div className="flex min-w-0 flex-col gap-1.5">
              <label htmlFor="mr-heure" className={label}>{t('Heure')}</label>
              <select id="mr-heure" value={f.heure} onChange={set('heure')} className={field}>
                {HOURS.map((h) => <option key={h}>{h}</option>)}
              </select>
            </div>
            <div className="flex min-w-0 flex-col gap-1.5">
              <label htmlFor="mr-pers" className={label}>{t('Personnes')}</label>
              <select id="mr-pers" value={f.personnes} onChange={set('personnes')} className={field}>
                {GUESTS.map((g) => <option key={g}>{g}</option>)}
              </select>
            </div>
            <div className="flex min-w-0 flex-col gap-1.5">
              <label htmlFor="mr-espace" className={label}>{t('Espace')}</label>
              <select id="mr-espace" value={f.espace} onChange={set('espace')} className={field}>
                {AREAS.map((a) => <option key={a} value={a}>{t(a)}</option>)}
              </select>
            </div>
            <div className="flex min-w-0 flex-col gap-1.5 md:col-span-2">
              <label htmlFor="mr-msg" className={label}>
                {t('Demande particulière')} <span className="font-normal normal-case tracking-normal text-[#6b7f80]">{t('(facultatif)')}</span>
              </label>
              <textarea
                id="mr-msg"
                maxLength={500}
                placeholder={t('Anniversaire, allergie, table près de la fenêtre…')}
                value={f.message}
                onChange={set('message')}
                className={`${field} min-h-[84px] resize-y py-3 leading-normal`}
              />
            </div>
            {/* Champ piège : invisible pour un humain, rempli par les robots. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor="mr-site">Site</label>
              <input id="mr-site" tabIndex={-1} autoComplete="off" value={f.site} onChange={set('site')} />
            </div>
            <p role="alert" className={`m-0 text-sm leading-normal md:col-span-2 ${error ? 'text-[#8a1c1c]' : ''}`}>{error}</p>
            <button
              type="submit"
              disabled={busy}
              className="btn-gold min-h-[54px] cursor-pointer rounded-full border-0 font-sans text-sm font-semibold uppercase tracking-[0.14em] disabled:cursor-wait disabled:opacity-60 md:col-span-2"
            >
              {busy ? t('Envoi en cours…') : t('Envoyer la demande')}
            </button>
            <p className="m-0 text-center text-xs text-[#5b6d6e] md:col-span-2">
              {t('Vous recevez une confirmation par e-mail. Notre équipe vous confirme la table par WhatsApp ou par téléphone.')}
            </p>
          </form>
        )}
      </m.div>
    </m.div>
  )
}
