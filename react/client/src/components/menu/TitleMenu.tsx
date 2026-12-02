import { useTranslation } from '../../i18n/useTranslation'
import type { Menu } from '../../types'

// Bandeau du menu choisi : couverture, rubrique, titre, présentation et lien vers le PDF complet.
export default function TitleMenu({ menu }: { menu: Menu }) {
  const { t } = useTranslation()
  return (
    <div className="flex flex-wrap items-center gap-7 rounded-[22px] bg-miyu-cream p-[22px] text-miyu-green md:p-7">
      <div className="h-[156px] w-[110px] flex-none overflow-hidden rounded-[10px] shadow-[0_10px_24px_rgba(0,0,0,0.25)]">
        <img src={menu.cover} alt={`${t('Couverture')} : ${t(menu.title)}`} className="block h-full w-full object-cover" />
      </div>
      <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-2">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.28em] text-[#9a6f3c]">{t(menu.kicker)}</p>
        <h2 className="m-0 font-serif text-[clamp(32px,3.4vw,46px)] font-semibold leading-[1.05]">{t(menu.title)}</h2>
        <p className="m-0 text-[15px] leading-relaxed text-[#3e5a5d]">{t(menu.intro)}</p>
      </div>
      <a
        href={menu.pdf}
        target="_blank"
        rel="noopener"
        className="inline-flex min-h-[52px] flex-none items-center gap-2.5 rounded-full bg-miyu-green px-7 text-sm font-semibold uppercase tracking-[0.14em] !text-miyu-gold md:text-[13px]"
      >
        {t('Menu complet (PDF) ↗')}
      </a>
    </div>
  )
}
