import { useEffect, useState } from 'react'
import { m } from 'motion/react'
import { loungeSlides } from '../../datas/events'
import { useTranslation } from '../../i18n/useTranslation'
import { useReservation } from '../reservation/ReservationContext'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'

// Diaporama plein écran du lounge (photo suivante toutes les 5,5 s, points pour choisir), titre et boutons.
export default function LoungeHero() {
  const { t } = useTranslation()
  const { open } = useReservation()
  const [slide, setSlide] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setSlide((s) => (s + 1) % loungeSlides.length), 5500)
    return () => clearInterval(timer)
  }, [])

  return (
    <section aria-label={t('Ambiance du lounge et du rooftop')} className="relative h-[min(86vh,820px)] min-h-[520px] overflow-hidden bg-[#010e10]">
      {loungeSlides.map((s, i) => (
        <img
          key={s.src}
          src={s.src}
          alt={t(s.alt)}
          className={`absolute inset-0 block h-full w-full object-cover object-[center_top] transition-[opacity,transform] duration-[1600ms,7000ms] ease-out ${
            i === slide ? 'scale-[1.06] opacity-100' : 'scale-100 opacity-0'
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(1,14,16,0.55)_0%,rgba(1,14,16,0.05)_32%,rgba(1,14,16,0.35)_62%,rgba(1,14,16,0.97)_100%)]" />
      <m.div
        className="pointer-events-none absolute -bottom-[30%] -left-[10%] h-[70%] w-[70%] bg-[radial-gradient(closest-side,rgba(239,198,136,0.22),transparent)]"
        animate={{ opacity: [0.55, 0.9, 0.55] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-x-0 bottom-0 px-6 pb-14">
        <div className="mx-auto flex max-w-site flex-wrap items-end justify-between gap-7">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-4">
            <Reveal onMount delay={0.4} as="p" className="text-gold m-0 font-script text-[clamp(40px,4.4vw,60px)] leading-none">
              {t('La nuit commence ici')}
            </Reveal>
            <Reveal
              onMount
              delay={0.6}
              as="h1"
              className="m-0 font-serif text-[clamp(48px,7vw,104px)] font-medium leading-[0.95] text-[#f8f1e3] [text-shadow:0_6px_40px_rgba(0,0,0,0.5)]"
            >
              {t('Lounge & Rooftop')}
            </Reveal>
            <m.div
              className="h-0.5 w-[120px] origin-left bg-[linear-gradient(90deg,#efc688,rgba(239,198,136,0))]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.1, delay: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
            />
            <Reveal onMount delay={0.8} as="p" className="m-0 max-w-[540px] text-lg font-light leading-[1.65] text-[#e3ddd0]">
              {t('Cocktails signature, DJ sets et grandes bouteilles sous les étoiles de Pointe-Noire. Afterworks, soirées à thème et nuits au rooftop.')}
            </Reveal>
            <Reveal onMount delay={1} className="flex flex-wrap gap-3.5 pt-1.5">
              <Button size="lg" onClick={() => open()} className="!px-8 md:!text-[13px]">
                {t('Réserver une table')}
              </Button>
              <Button size="lg" variant="outline" href="#lr-soirees" className="!border-[rgba(239,198,136,0.6)] !bg-[rgba(1,14,16,0.35)] md:!text-[13px]">
                {t('Les soirées')}
              </Button>
            </Reveal>
          </div>
          <div role="group" aria-label={t('Choisir une photo')} className="flex gap-2.5 pb-2">
            {loungeSlides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                aria-label={`Photo ${i + 1} ${t('sur 4')}`}
                aria-pressed={i === slide}
                onClick={() => setSlide(i)}
                className={`h-3 min-w-3 cursor-pointer rounded-full border border-[rgba(239,198,136,0.8)] p-0 transition-[width,background] duration-[400ms] hover:bg-[rgba(239,198,136,0.75)] ${
                  i === slide ? 'w-[34px] bg-miyu-gold' : 'w-3 bg-transparent'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
