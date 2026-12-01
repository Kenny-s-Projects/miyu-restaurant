import { contact } from '../../datas/contact'
import { useTranslation } from '../../i18n/useTranslation'
import Button from '../ui/Button'
import { InstagramIcon } from '../ui/Icons'
import Reveal from '../ui/Reveal'

// « Les rendez-vous — Lounge & Rooftop » : renvoie vers Instagram (les affiches y sont publiées).
export default function Events() {
  const { t } = useTranslation()
  return (
    <section id="evenements" className="bg-arches px-6 py-[100px]">
      <div className="mx-auto flex max-w-site flex-col gap-12">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-gold m-0 font-script text-5xl leading-none">{t('Les rendez-vous')}</p>
          <Reveal as="h2" className="m-0 font-serif text-[clamp(36px,4vw,56px)] font-medium leading-[1.05] text-miyu-cream">
            {t('Lounge & Rooftop')}
          </Reveal>
          <p className="m-0 max-w-[560px] text-base leading-relaxed text-miyu-muted">
            {t('Chaque semaine, une soirée à vivre. Réservations uniquement.')}
          </p>
        </div>
        <div className="flex justify-center">
          <Button
            href={contact.instagram}
            external
            className="min-h-[54px] whitespace-nowrap !px-[22px] !tracking-[0.06em] transition duration-300 hover:-translate-y-1.5 hover:shadow-lift md:!px-8 md:!tracking-[0.14em]"
          >
            <InstagramIcon />
            {t('Suivez-nous sur Instagram')}
          </Button>
        </div>
      </div>
    </section>
  )
}
