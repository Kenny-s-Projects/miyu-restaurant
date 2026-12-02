import { useTranslation } from '../../i18n/useTranslation'
import Reveal from '../ui/Reveal'

// En-tête de la page Contact.
export default function ContactHero() {
  const { t } = useTranslation()
  return (
    <section className="bg-arches px-6 pb-16 pt-[72px]">
      <div className="mx-auto flex max-w-site flex-col items-center gap-3.5 text-center">
        <Reveal onMount delay={0.2} as="p" className="text-gold m-0 font-script text-[52px] leading-none">
          {t('Contact')}
        </Reveal>
        <Reveal onMount delay={0.35} as="h1" className="m-0 font-serif text-[clamp(42px,5.4vw,76px)] font-medium leading-none text-miyu-cream">
          {t('Écrivez-nous')}
        </Reveal>
        <Reveal onMount delay={0.5} as="p" className="m-0 max-w-[560px] text-[17px] font-light leading-[1.65] text-miyu-soft">
          {t('Une question, un événement privé ou une table à réserver : notre équipe vous répond rapidement.')}
        </Reveal>
      </div>
    </section>
  )
}
