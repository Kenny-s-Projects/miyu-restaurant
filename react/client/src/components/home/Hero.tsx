import { m } from 'motion/react'
import { useTranslation } from '../../i18n/useTranslation'
import { useReservation } from '../reservation/ReservationContext'
import Button from '../ui/Button'
import Carousel from '../ui/Carousel'
import Reveal from '../ui/Reveal'
import HeroVideo from '../christmas/HeroVideo'
import { christmas } from '../../datas/christmas'

const arch = { initial: { opacity: 0, y: 40, scale: 0.97 }, animate: { opacity: 1, y: 0, scale: 1 } }

function TonightCard({ className = '' }: { className?: string }) {
  const { t } = useTranslation()
  return (
    <div className={`rounded-[18px] border border-gold-30 bg-[rgba(239,198,136,0.08)] p-[22px] ${className}`}>
      <p className="text-gold m-0 mb-1.5 font-script text-[34px] leading-none">{t('Ce soir')}</p>
      <p className="m-0 text-sm leading-normal text-miyu-soft">{t('Réservations ouvertes pour la salle, le lounge et le rooftop.')}</p>
    </div>
  )
}

// Héro : accroche, boutons, et photos en arche (carrousel sur téléphone).
export default function Hero() {
  const { t, to } = useTranslation()
  const { open } = useReservation()
  return (
    <section className="bg-arches relative overflow-hidden">
      {christmas.enabled && <HeroVideo />}
      <div className="relative mx-auto flex max-w-site flex-wrap items-center gap-8 px-6 pb-16 pt-12 md:gap-14 md:pb-24 md:pt-[72px]">
        <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-[26px]">
          <Reveal onMount delay={0.55} as="p" className="m-0 text-[13px] uppercase tracking-[0.32em] text-miyu-gold">
            {t('Restaurant · Lounge bar · Rooftop')}
          </Reveal>
          <Reveal onMount delay={0.75} as="h1" className="m-0 font-serif text-[clamp(48px,6.4vw,92px)] font-medium leading-[0.98] text-miyu-cream">
            {t("L'art japonais,")}
            <br />
            <span className="text-gold italic">{t('au cœur')}</span> {t('de Pointe-Noire')}
          </Reveal>
          <Reveal onMount delay={0.95} as="p" className="m-0 max-w-[520px] text-lg font-light leading-[1.65] text-miyu-soft">
            {t(
              "Sushis préparés sous vos yeux, grillades et saveurs d'Asie, cocktails au lounge et soirées sur le rooftop. Une adresse élégante pour dîner, se retrouver et célébrer.",
            )}
          </Reveal>
          <Reveal onMount delay={1.15} className="flex flex-wrap gap-3.5 pt-1.5">
            <Button size="lg" onClick={() => open()}>
              {t('Réserver une table')}
            </Button>
            <Button size="lg" variant="outline" to={to('/menu')}>
              {t('Découvrir la carte')}
            </Button>
          </Reveal>
        </div>

        <Carousel desktop="md:flex md:flex-[1_1_420px] md:items-end md:gap-[18px]" className="relative min-w-0 max-md:basis-[calc(100%+3rem)]">
          <m.div
            {...arch}
            transition={{ duration: 1.2, delay: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
            className="h-[440px] min-w-0 overflow-hidden rounded-[220px_220px_18px_18px] border border-gold-45 md:h-[560px] md:flex-[1.25_1_0]"
          >
            <img src="/images/maki.webp" alt={t("Makis au saumon garnis d'œufs de poisson")} className="block h-full w-full object-cover" />
          </m.div>
          <m.div
            {...arch}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
            className="h-[440px] min-w-0 overflow-hidden rounded-[18px] border border-gold-25 md:hidden"
          >
            <img src="/images/plateau.webp" alt={t('Grand plateau de sushis, nigiris et makis')} className="block h-full w-full object-cover" />
          </m.div>
          <m.div
            {...arch}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
            className="hidden min-w-0 flex-[1_1_0] flex-col gap-[18px] md:flex"
          >
            <div className="h-[300px] overflow-hidden rounded-[18px] border border-gold-25">
              <img src="/images/plateau.webp" alt="" className="block h-full w-full object-cover" />
            </div>
            <TonightCard />
          </m.div>
        </Carousel>

        <TonightCard className="basis-full md:hidden" />
      </div>
    </section>
  )
}
