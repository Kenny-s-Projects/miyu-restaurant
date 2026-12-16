import { banner, noelDinner } from '../../datas/christmas'
import { useTranslation } from '../../i18n/useTranslation'
import { useReservation } from '../reservation/ReservationContext'

// Bandeau rouge de Noël, tout en haut de chaque page.
export default function ChristmasBanner() {
  const { t } = useTranslation()
  const { open } = useReservation()
  return (
    <div className="relative z-20 border-b border-gold-45 bg-[#7d1a22] text-miyu-cream">
      <div className="mx-auto flex max-w-site items-center justify-center gap-x-3 md:gap-x-4 gap-y-1.5 px-4 py-2 text-center text-xs leading-snug md:text-[13px]">
        <p className="m-0">
          <span className="font-semibold uppercase tracking-[0.12em] text-miyu-gold">{t(banner.label)}</span>
          <span className="mx-2 text-miyu-gold/60">·</span>
          <span className="hidden md:inline">{t(banner.text)}</span>
          <span className="md:hidden">{t(banner.short)}</span>
        </p>
        <button
          type="button"
          onClick={() => open({ date: noelDinner.date })}
          className="btn-gold inline-flex min-h-8 cursor-pointer items-center rounded-full border-0 px-4 text-[11px] font-semibold uppercase tracking-[0.16em]"
        >
          {t('Réserver')}
        </button>
      </div>
    </div>
  )
}
