import { useTranslation } from '../../i18n/useTranslation'
import Carousel from '../ui/Carousel'
import Reveal from '../ui/Reveal'

const SPACES = [
  { name: 'Restaurant', when: 'Déjeuner & dîner' },
  { name: 'Lounge bar', when: 'Cocktails & vins' },
  { name: 'Rooftop', when: 'Soirées & afterworks' },
]

const photo = 'group h-[440px] overflow-hidden rounded-[18px] md:h-[460px]'
const zoom = 'block h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.06]'

// « Bienvenue » : deux photos (carrousel sur téléphone) et les trois espaces.
export default function Experience() {
  const { t } = useTranslation()
  return (
    <section className="px-6 pb-[100px] pt-[120px]">
      <div className="mx-auto flex max-w-site flex-wrap items-center gap-16">
        <Carousel desktop="md:grid md:flex-[1_1_440px] md:grid-cols-2 md:gap-[18px]" className="min-w-0 max-md:basis-[calc(100%+3rem)]">
          <div className={photo}>
            <img src="/images/table.webp" alt={t('Table dressée en marbre avec assiettes vertes et serviettes en lin')} className={zoom} />
          </div>
          <div className={`${photo} md:mt-[60px]`}>
            <img src="/images/accueil.webp" alt={t("Comptoir d'accueil MIYU sous un lustre doré")} className={zoom} />
          </div>
        </Carousel>

        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-[22px]">
          <p className="text-gold m-0 font-script text-[46px] leading-none">{t('Bienvenue')}</p>
          <Reveal as="h2" className="m-0 font-serif text-[clamp(36px,4vw,56px)] font-medium leading-[1.05] text-miyu-cream">
            {t('Une maison élégante, pensée pour prendre le temps')}
          </Reveal>
          <p className="m-0 text-[17px] font-light leading-[1.75] text-miyu-soft">
            {t(
              'Tables en marbre, lumière dorée, service attentionné : chez MIYU, chaque détail prépare la soirée. Le restaurant accueille vos déjeuners et dîners, le lounge bar vos apéritifs et le rooftop vos nuits les plus festives.',
            )}
          </p>
          <div className="grid grid-cols-1 border-t border-gold-20 pt-3 md:grid-cols-3 md:gap-4">
            {SPACES.map((s) => (
              <div key={s.name} className="flex items-baseline justify-between gap-3 border-b border-[rgba(239,198,136,0.14)] py-3.5 md:block md:border-0 md:pb-0 md:pt-4">
                <p className="m-0 font-serif text-[26px] text-miyu-gold">{t(s.name)}</p>
                <p className="m-0 text-[13px] text-miyu-muted md:mt-1">{t(s.when)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
