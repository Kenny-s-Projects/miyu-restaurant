import { events } from '../../datas/events'
import { useTranslation } from '../../i18n/useTranslation'
import Carousel from '../ui/Carousel'
import Reveal from '../ui/Reveal'

// « Les rendez-vous » : affiches des soirées (carrousel sur téléphone).
export default function LoungeEvents() {
  const { t } = useTranslation()
  return (
    <section id="lr-soirees" className="px-6 pb-[110px] pt-[60px]">
      <div className="mx-auto flex max-w-site flex-col gap-11">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-gold m-0 font-script text-5xl leading-none">{t('Les rendez-vous')}</p>
          <Reveal as="h2" className="m-0 font-serif text-[clamp(36px,4vw,56px)] font-medium leading-[1.05] text-miyu-cream">
            {t('Chaque semaine, une soirée à vivre')}
          </Reveal>
          <p className="m-0 max-w-[560px] text-base leading-relaxed text-miyu-muted">{t('Réservations uniquement.')}</p>
        </div>
        <Carousel desktop="md:grid md:grid-cols-[repeat(auto-fit,minmax(260px,1fr))] md:gap-6">
          {events.map((ev) => (
            <article
              key={ev.title}
              className="group flex flex-col overflow-hidden rounded-[18px] border border-[rgba(239,198,136,0.28)] bg-[#031417] transition duration-300 md:hover:-translate-y-1.5 md:hover:shadow-lift"
            >
              <div className="aspect-[4/5] overflow-hidden md:aspect-auto md:h-[330px]">
                <img
                  src={ev.image}
                  alt={t(ev.alt)}
                  className="block h-full w-full object-cover object-top transition-transform duration-[1200ms] group-hover:scale-[1.06]"
                />
              </div>
              <div className="flex flex-col gap-2.5 p-6">
                <p className="m-0 text-[13px] font-semibold uppercase tracking-[0.2em] text-miyu-gold md:text-xs">{t(ev.when)}</p>
                <h3 className="m-0 font-serif text-3xl font-semibold text-miyu-cream">{t(ev.title)}</h3>
                <p className="m-0 text-base leading-relaxed text-miyu-muted md:text-[15px]">{t(ev.description)}</p>
              </div>
            </article>
          ))}
        </Carousel>
      </div>
    </section>
  )
}
