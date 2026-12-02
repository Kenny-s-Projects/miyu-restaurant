import { contact } from '../../datas/contact'
import { useTranslation } from '../../i18n/useTranslation'
import SocialLinks from '../ui/SocialLinks'

const block = 'border-b border-gold-20 py-[22px]'
const label = 'm-0 mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-miyu-gold'
const text = 'm-0 text-[15px] leading-[1.65] text-miyu-ink'

// Coordonnées : adresse, téléphone & WhatsApp, e-mail, horaires, réseaux sociaux.
export default function ContactInfo() {
  const { t } = useTranslation()
  return (
    <aside className="flex min-w-0 flex-[1_1_300px] flex-col rounded-[20px] border border-gold-25 bg-miyu-dark px-8 pb-6 pt-2">
      <div className={block}>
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
      <div className={block}>
        <p className={label}>{t('Téléphone & WhatsApp')}</p>
        <p className={text}>
          <a href={contact.phoneHref}>{contact.phone}</a>
        </p>
      </div>
      <div className={block}>
        <p className={label}>{t('E-mail')}</p>
        <p className={text}>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
      </div>
      <div className={block}>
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
      <div className={block}>
        <p className={label}>{t('Réseaux sociaux')}</p>
        <SocialLinks />
      </div>
    </aside>
  )
}
