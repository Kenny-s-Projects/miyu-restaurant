import { Link, NavLink } from 'react-router-dom'
import { m } from 'motion/react'
import { useTranslation } from '../../i18n/useTranslation'
import { useReservation } from '../reservation/ReservationContext'
import CartButton from '../order/CartButton'

// Liens du menu. La page Lounge existe (/lounge) mais reste masquée : pour la réactiver, ajouter
// { path: '/lounge', label: 'Lounge' } ici.
const LINKS = [
  { path: '/', label: 'Accueil' },
  { path: '/menu', label: 'La carte' },
  { path: '/commander', label: 'Commander' },
  { path: '/contact', label: 'Contact' },
]

export default function Header() {
  const { t, to, lang, switchTo } = useTranslation()
  const { open } = useReservation()
  return (
    <m.header
      className="relative z-10 border-b border-gold-20"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <div className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-3 px-[18px] py-3 md:gap-[18px] md:px-6 md:py-[18px]">
        <Link to={to('/')} aria-label={t("MIYU, retour à l'accueil")} className="flex items-center gap-3.5">
          <img src="/images/monogram.jpg" alt="" className="h-[50px] w-[34px] object-cover" />
          <span className="text-gold text-[19px] font-medium tracking-[0.42em] md:text-[22px]">MÌYǓ</span>
        </Link>

        <nav
          aria-label={t('Navigation principale')}
          className="no-scrollbar order-3 flex basis-full justify-between gap-3 overflow-x-auto whitespace-nowrap py-1 text-xs uppercase tracking-[0.06em] md:order-none md:basis-auto md:flex-wrap md:justify-start md:gap-x-[30px] md:gap-y-1.5 md:text-[13px] md:tracking-[0.16em]"
        >
          {LINKS.map((l) => (
            <NavLink
              key={l.path}
              to={to(l.path)}
              end
              className={({ isActive }) => (isActive ? '!text-miyu-gold' : '!text-miyu-ink hover:!text-miyu-gold')}
            >
              {t(l.label)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <CartButton />
          <Link
            to={switchTo}
            hrefLang={lang === 'fr' ? 'en' : 'fr'}
            aria-label={lang === 'fr' ? 'English version' : 'Version française'}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-gold-45 px-2.5 text-xs font-semibold tracking-[0.16em]"
          >
            {lang === 'fr' ? 'EN' : 'FR'}
          </Link>
          <button
            type="button"
            onClick={() => open()}
            className="btn-gold inline-flex min-h-11 cursor-pointer items-center rounded-full border-0 px-[26px] text-[13px] font-semibold uppercase tracking-[0.16em]"
          >
            {t('Réserver')}
          </button>
        </div>
      </div>
    </m.header>
  )
}
