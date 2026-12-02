import { contact } from '../../datas/contact'
import { useTranslation } from '../../i18n/useTranslation'
import { useReservation } from '../reservation/ReservationContext'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import SocialLinks from '../ui/SocialLinks'

const card = 'rounded-2xl border border-gold-25 bg-[rgba(1,31,36,0.85)] p-[26px]'
const label = 'm-0 mb-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-miyu-gold'
const text = 'm-0 text-[15px] leading-relaxed text-miyu-ink'

// « Votre table vous attend » : appel à réserver, adresse, horaires et contacts.
export default function ReserveCTA() {
  const { t } = useTranslation()
  const { open } = useReservation()
  return (
    <section id="contact" className="bg-arches px-6 py-[110px]">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-7 text-center">
        <img src="/images/logo.jpg" alt={t('Logo MIYU')} className="block h-auto w-[150px]" />
        <Reveal as="h2" className="m-0 font-serif text-[clamp(38px,4.4vw,62px)] font-medium leading-[1.05] text-miyu-cream">
          {t('Votre table vous attend')}
        </Reveal>
        <div className="flex flex-wrap justify-center gap-3.5">
          <Button size="lg" onClick={() => open()}>
            {t('Réserver en ligne')}
          </Button>
          <Button size="lg" variant="outline" href={contact.phoneHref} className="!tracking-[0.1em] normal-case">
            {contact.phone}
          </Button>
        </div>
        <div className="mt-7 grid w-full grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5 text-left">
          <div className={card}>
            <p className={label}>{t('Adresse')}</p>
            <p className={text}>
              {contact.addressLines.map((l, i) => (
                <span key={l}>
                  {i > 0 && <br />}
                  {t(l)}
                </span>
              ))}
            </p>
          </div>
          <div className={card}>
            <p className={label}>{t('Horaires')}</p>
            <p className={text}>
              {contact.hours.map((h, i) => (
                <span key={h}>
                  {i > 0 && <br />}
                  {t(h)}
                </span>
              ))}
            </p>
          </div>
          <div className={card}>
            <p className={label}>{t('Réservations')}</p>
            <p className={text}>
              {contact.phone}
              <br />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
            <SocialLinks className="mt-3.5" />
          </div>
        </div>
      </div>
    </section>
  )
}
