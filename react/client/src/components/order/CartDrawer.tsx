import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { fcfa, ordering } from '../../datas/order'
import { useTranslation } from '../../i18n/useTranslation'
import { useOrder, type CartLine } from './OrderContext'

const field =
  'box-border min-h-12 w-full rounded-xl border border-gold-30 bg-[rgba(1,31,36,0.6)] px-3.5 font-sans text-[15px] text-miyu-cream placeholder:text-miyu-muted focus:outline focus:outline-2 focus:outline-offset-1 focus:outline-miyu-gold'

const lineName = (l: CartLine) => l.item.name + (l.glass ? ' (verre)' : '')

/** Message WhatsApp envoyé à MIYU (toujours en français) : un article par ligne. */
export function orderMessage(lines: CartLine[], total: number, nom: string, livraison: boolean, adresse: string, lang: string) {
  return [
    'Bonjour MIYU, je veux commander :',
    ...lines.map((l) => `${l.qty}x ${lineName(l)} — ${fcfa(l.qty * l.unit)} FCFA`),
    `Total : ${fcfa(total)} FCFA`,
    `Nom : ${nom}`,
    livraison ? `Livraison : ${adresse}` : 'Retrait au restaurant',
    lang === 'en' ? 'Langue du client : anglais' : '',
  ]
    .filter(Boolean)
    .join('\n')
}

// Panneau du panier (à droite) : articles, total, nom, retrait ou livraison, envoi sur WhatsApp.
export default function CartDrawer() {
  const { t, lang } = useTranslation()
  const { lines, total, setQty, clear, drawer, setDrawer, open } = useOrder()
  const [nom, setNom] = useState('')
  const [livraison, setLivraison] = useState(false)
  const [adresse, setAdresse] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!drawer) return
    setSent(false)
    const prev = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDrawer(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      prev?.focus?.()
    }
  }, [drawer, setDrawer])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!open) return setError(t('Les commandes en ligne sont ouvertes de 12h à 23h.'))
    if (!lines.length) return setError(t('Votre panier est vide.'))
    if (nom.trim().length < 2) return setError(t('Merci d’indiquer votre nom.'))
    if (livraison && adresse.trim().length < 5) return setError(t('Merci d’indiquer l’adresse de livraison.'))
    setError('')
    const text = orderMessage(lines, total, nom.trim(), livraison, adresse.trim(), lang)
    window.open(`https://wa.me/${ordering.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    setSent(true)
  }

  return (
    <AnimatePresence>
      {drawer && (
        <m.div className="fixed inset-0 z-[900] flex justify-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button type="button" aria-label={t('Fermer')} onClick={() => setDrawer(false)} className="absolute inset-0 cursor-default border-0 bg-[rgba(1,20,23,0.7)] backdrop-blur-[3px]" />
          <m.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            className="relative flex h-full w-full max-w-[440px] flex-col border-l border-gold-30 bg-miyu-dark"
            initial={{ x: 40 }}
            animate={{ x: 0 }}
            exit={{ x: 40 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <div className="flex items-center justify-between border-b border-gold-20 px-5 py-4">
              <h2 id="cart-title" className="m-0 font-serif text-[26px] font-medium text-miyu-cream">{t('Votre panier MIYU')}</h2>
              <button ref={closeRef} type="button" aria-label={t('Fermer')} onClick={() => setDrawer(false)} className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gold-30 bg-transparent text-xl text-miyu-gold">×</button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {lines.length === 0 ? (
                <p className="m-0 py-10 text-center text-miyu-muted">{t('Votre panier est vide.')}</p>
              ) : (
                <ul className="m-0 flex list-none flex-col gap-3 p-0">
                  {lines.map((l) => (
                    <li key={l.key} className="rounded-2xl border border-gold-16 bg-miyu-green p-3.5">
                      <div className="flex items-start justify-between gap-3">
                        <p className="m-0 font-serif text-lg leading-snug text-miyu-cream">{lineName(l)}</p>
                        <button type="button" aria-label={`${t('Supprimer')} : ${lineName(l)}`} onClick={() => setQty(l.key, 0)} className="cursor-pointer border-0 bg-transparent p-1 text-miyu-muted hover:text-miyu-gold">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13" /></svg>
                        </button>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-sm text-miyu-gold">{fcfa(l.unit)} M</span>
                        <div className="flex items-center gap-2">
                          <button type="button" aria-label={t('Retirer')} onClick={() => setQty(l.key, l.qty - 1)} className="h-8 w-8 cursor-pointer rounded-full border border-gold-45 bg-transparent text-miyu-gold">−</button>
                          <span className="w-5 text-center tabular-nums text-miyu-cream">{l.qty}</span>
                          <button type="button" aria-label={t('Ajouter')} onClick={() => setQty(l.key, l.qty + 1)} className="btn-gold h-8 w-8 cursor-pointer rounded-full border-0">+</button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              {lines.length > 0 && (
                <button type="button" onClick={clear} className="mt-3 cursor-pointer border-0 bg-transparent p-0 text-sm text-miyu-muted underline">{t('Vider le panier')}</button>
              )}
            </div>

            <form noValidate onSubmit={submit} className="flex flex-col gap-3 border-t border-gold-20 px-5 pb-5 pt-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm uppercase tracking-[0.14em] text-miyu-muted">{t('Total')}</span>
                <span className="text-gold font-serif text-[28px] font-semibold tabular-nums">{fcfa(total)} FCFA</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="cart-nom" className="text-[11px] uppercase tracking-[0.16em] text-miyu-muted">{t('Votre nom')} *</label>
                <input id="cart-nom" value={nom} onChange={(e) => setNom(e.target.value)} placeholder={t('Nom complet')} autoComplete="name" className={field} />
              </div>
              <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label={t('Mode de commande')}>
                {[false, true].map((v) => (
                  <button
                    key={String(v)}
                    type="button"
                    role="radio"
                    aria-checked={livraison === v}
                    onClick={() => setLivraison(v)}
                    className={`min-h-11 cursor-pointer rounded-full border px-3 text-[13px] font-semibold ${livraison === v ? 'btn-gold border-transparent' : 'border-gold-45 bg-transparent text-miyu-gold'}`}
                  >
                    {v ? t('Je veux être livré') : t('Je viens chercher')}
                  </button>
                ))}
              </div>
              {livraison && (
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="cart-adresse" className="text-[11px] uppercase tracking-[0.16em] text-miyu-muted">{t('Adresse de livraison')} *</label>
                  <input id="cart-adresse" value={adresse} onChange={(e) => setAdresse(e.target.value)} placeholder={t('Quartier, rue, point de repère')} autoComplete="street-address" className={field} />
                  <p className="m-0 text-xs text-miyu-muted">{t('Livraison offerte à Pointe-Noire.')}</p>
                </div>
              )}
              {error && <p role="alert" className="m-0 text-sm text-[#f0a6a0]">{error}</p>}
              {sent && !error && (
                <p role="status" className="m-0 rounded-xl border border-gold-30 p-3 text-sm leading-relaxed text-miyu-soft">
                  {t('WhatsApp s’ouvre avec votre commande : appuyez sur « Envoyer » pour la transmettre à MIYU.')}
                </p>
              )}
              <button type="submit" disabled={!lines.length} className="btn-gold inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2.5 rounded-full border-0 text-sm font-semibold uppercase tracking-[0.12em] disabled:opacity-50">
                {t('Commander sur WhatsApp')}
              </button>
            </form>
          </m.aside>
        </m.div>
      )}
    </AnimatePresence>
  )
}
