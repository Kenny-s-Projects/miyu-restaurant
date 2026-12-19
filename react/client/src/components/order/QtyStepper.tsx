import { useTranslation } from '../../i18n/useTranslation'
import { useOrder } from './OrderContext'

const btn =
  'inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border text-lg leading-none transition disabled:cursor-default disabled:opacity-30'

// Boutons − quantité + d'un produit (clé « id » ou « id:verre »).
export default function QtyStepper({ id, label }: { id: string; label: string }) {
  const { t } = useTranslation()
  const { qty, setQty } = useOrder()
  const n = qty(id)
  return (
    <div className="flex shrink-0 items-center gap-2">
      <button
        type="button"
        aria-label={`${t('Retirer')} : ${label}`}
        disabled={n === 0}
        onClick={() => setQty(id, n - 1)}
        className={`${btn} border-gold-45 bg-transparent text-miyu-gold`}
      >
        −
      </button>
      <span className="w-5 text-center text-[15px] tabular-nums text-miyu-cream" aria-live="polite">{n}</span>
      <button
        type="button"
        aria-label={`${t('Ajouter')} : ${label}`}
        onClick={() => setQty(id, n + 1)}
        className={`${btn} btn-gold border-transparent`}
      >
        +
      </button>
    </div>
  )
}
