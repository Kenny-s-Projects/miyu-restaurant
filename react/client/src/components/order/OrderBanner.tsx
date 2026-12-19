import { useTranslation } from '../../i18n/useTranslation'
import Button from '../ui/Button'
import { WhatsAppIcon } from '../ui/Icons'
import Reveal from '../ui/Reveal'

// Bannière « Commandez en ligne » (accueil et page La carte) : renvoie vers /commander.
export default function OrderBanner({ className = '' }: { className?: string }) {
  const { t, to } = useTranslation()
  return (
    <section className={`px-6 ${className}`}>
      <Reveal className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-6 rounded-[22px] border border-gold-45 bg-miyu-dark px-6 py-8 shadow-lift md:px-12 md:py-10">
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-2.5">
          <p className="text-gold m-0 font-script text-[40px] leading-none">{t('Envie de MIYU chez vous ?')}</p>
          <h2 className="m-0 font-serif text-[clamp(30px,3.4vw,46px)] font-medium leading-[1.05] text-miyu-cream">{t('Commandez en ligne')}</h2>
          <p className="m-0 max-w-[560px] text-[15px] leading-relaxed text-miyu-soft">
            {t('Toute la carte, à emporter ou livrée gratuitement à Pointe-Noire. Commandes de 12h à 23h, envoyées directement sur WhatsApp.')}
          </p>
        </div>
        <Button to={to('/commander')} size="lg" className="w-full whitespace-nowrap !px-5 !tracking-[0.08em] transition duration-300 hover:-translate-y-1 hover:shadow-lift md:w-auto md:!px-[34px] md:!tracking-[0.14em]">
          <WhatsAppIcon size={18} />
          {t('Commander maintenant')}
        </Button>
      </Reveal>
    </section>
  )
}
