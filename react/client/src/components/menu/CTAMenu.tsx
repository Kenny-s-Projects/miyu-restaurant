import { useTranslation } from '../../i18n/useTranslation'
import type { Menu } from '../../types'
import { useReservation } from '../reservation/ReservationContext'
import Button from '../ui/Button'

// Bas de la page Menu : menu complet en PDF, réservation, et mention sur les prix.
export default function CTAMenu({ menu }: { menu: Menu }) {
  const { t } = useTranslation()
  const { open } = useReservation()
  return (
    <div className="flex flex-col gap-8 pt-3">
      <div className="flex flex-wrap justify-center gap-3.5">
        <Button href={menu.pdf} external size="lg" className="!px-8 md:!text-[13px]">
          {t('Voir tout le menu en PDF ↗')}
        </Button>
        <Button variant="outline" size="lg" onClick={() => open()} className="!px-[30px] md:!text-[13px]">
          {t('Réserver une table')}
        </Button>
      </div>
      <p className="m-0 text-center text-[13px] text-miyu-footer md:text-xs">
        {t('Prix indiqués en M. Allergènes et détails complets dans les menus PDF.')}
      </p>
    </div>
  )
}
