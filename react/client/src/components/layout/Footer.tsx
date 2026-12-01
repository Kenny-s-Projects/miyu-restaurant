import { useTranslation } from '../../i18n/useTranslation'
import SocialLinks from '../ui/SocialLinks'

export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="border-t border-gold-20 bg-miyu-dark">
      <div className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-4 px-6 py-7 text-[13px] text-miyu-footer">
        <span className="text-gold text-base tracking-[0.42em]">MÌYǓ</span>
        <span>{t('Restaurant & Lounge Bar · Pointe-Noire, République du Congo')}</span>
        <span className="inline-flex items-center gap-3.5">
          <SocialLinks />
          <span>© {new Date().getFullYear()} MIYU</span>
        </span>
      </div>
    </footer>
  )
}
