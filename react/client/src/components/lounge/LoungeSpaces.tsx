import { Link } from 'react-router-dom'
import { useTranslation } from '../../i18n/useTranslation'

// Le lounge, le rooftop et vos événements.
export default function LoungeSpaces() {
  const { t, to } = useTranslation()
  const item = 'border-t border-[rgba(239,198,136,0.35)] pt-[18px]'
  const label = 'm-0 mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-miyu-gold'
  const text = 'm-0 text-base leading-[1.65] text-miyu-soft'
  return (
    <section className="px-6 pb-10 pt-[90px]">
      <div className="mx-auto grid max-w-site grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-7">
        <div className={item}>
          <p className={label}>{t('Le lounge')}</p>
          <p className={text}>{t('Banquettes en velours, bar à cocktails et service à table pour les bouteilles.')}</p>
        </div>
        <div className={item}>
          <p className={label}>{t('Le rooftop')}</p>
          <p className={text}>{t("En plein air, au-dessus de la ville : DJ, lumières et soirées jusqu'au bout de la nuit.")}</p>
        </div>
        <div className={item}>
          <p className={label}>{t('Vos événements')}</p>
          <p className={text}>
            {t("Anniversaires, afterworks d'entreprise, privatisations :")}{' '}
            <Link to={to('/contact')} className="border-b border-[rgba(239,198,136,0.5)]">
              {t('parlons-en')}
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  )
}
