import { fcfa } from '../../datas/order'
import { useTranslation } from '../../i18n/useTranslation'
import { useOrder } from './OrderContext'

// Bouton panier de l'en-tête : visible dès qu'il y a un article et que les commandes sont ouvertes.
export default function CartButton() {
  const { t } = useTranslation()
  const { count, total, open, setDrawer } = useOrder()
  if (!open || count === 0) return null
  return (
    <button
      type="button"
      onClick={() => setDrawer(true)}
      aria-label={`${t('Mon panier')} : ${count}`}
      className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-gold-45 bg-transparent px-3.5 text-xs font-semibold tracking-[0.08em] text-miyu-gold"
    >
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z" />
        <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
      </svg>
      <span className="tabular-nums">{count}</span>
      <span className="hidden tabular-nums sm:inline">· {fcfa(total)} M</span>
    </button>
  )
}
