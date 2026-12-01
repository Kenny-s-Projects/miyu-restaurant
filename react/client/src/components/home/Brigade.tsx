import { useTranslation } from '../../i18n/useTranslation'
import Reveal from '../ui/Reveal'

// « Notre brigade » : photo de l'équipe de cuisine et présentation.
export default function Brigade() {
  const { t } = useTranslation()
  return (
    <section className="bg-miyu-dark px-6 py-[100px]">
      <div className="mx-auto flex max-w-site flex-wrap items-center gap-14">
        <Reveal className="group aspect-[3/2] min-w-0 flex-[1_1_100%] overflow-hidden rounded-[18px] border border-gold-30 md:aspect-auto md:h-[460px] md:flex-[1.3_1_480px]">
          <img
            src="/images/brigade.webp"
            alt={t('La brigade de cuisine MIYU devant le logo lumineux')}
            className="block h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.06]"
          />
        </Reveal>
        <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-5">
          <p className="m-0 text-[13px] uppercase tracking-[0.32em] text-miyu-gold">{t('Notre brigade')}</p>
          <Reveal as="h2" className="m-0 font-serif text-[clamp(34px,3.6vw,50px)] font-medium leading-[1.08] text-miyu-cream">
            {t("Des chefs passionnés, un savoir-faire venu d'Asie")}
          </Reveal>
          <p className="m-0 text-[17px] font-light leading-[1.75] text-miyu-soft">
            {t(
              "Sushis, wok et grillades : notre équipe de cuisine prépare chaque assiette avec précision et générosité, du déjeuner jusqu'au dernier service.",
            )}
          </p>
        </div>
      </div>
    </section>
  )
}
