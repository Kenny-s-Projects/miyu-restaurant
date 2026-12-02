import { contact } from '../../datas/contact'
import { useTranslation } from '../../i18n/useTranslation'
import { FacebookIcon, InstagramIcon } from './Icons'

const round =
  'inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-55 text-miyu-gold transition duration-300 hover:-translate-y-1.5 hover:shadow-lift'

// Boutons ronds Instagram et Facebook (pied de page, bloc contact).
export default function SocialLinks({ className = '' }: { className?: string }) {
  const { t } = useTranslation()
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <a href={contact.instagram} target="_blank" rel="noopener" aria-label={t('Instagram de MIYU')} className={round}>
        <InstagramIcon />
      </a>
      <a href={contact.facebook} target="_blank" rel="noopener" aria-label={t('Facebook de MIYU')} className={round}>
        <FacebookIcon />
      </a>
    </span>
  )
}
