import { m } from 'motion/react'
import { menus } from '../../datas/menus'
import { useTranslation } from '../../i18n/useTranslation'
import type { MenuId } from '../../types'
import Reveal from '../ui/Reveal'

interface Props {
  active: MenuId
  onSelect: (id: MenuId) => void
}

// En-tête de la page Menu : « La carte — Nos menus » et les onglets Restaurant / Lounge / Vins / Bar & boissons.
export default function HeroSection({ active, onSelect }: Props) {
  const { t } = useTranslation()

  // Flèches gauche/droite pour passer d'un onglet à l'autre (accessibilité clavier).
  const onKey = (e: React.KeyboardEvent, index: number) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = menus[(index + step + menus.length) % menus.length]
    onSelect(next.id)
    document.getElementById(`tab-${next.id}`)?.focus()
  }

  return (
    <section className="bg-arches px-6 pb-14 pt-[72px]">
      <div className="mx-auto flex max-w-site flex-col items-center gap-9 text-center">
        <div className="flex flex-col items-center gap-3.5">
          <Reveal onMount delay={0.2} as="p" className="text-gold m-0 font-script text-[52px] leading-none">
            {t('La carte')}
          </Reveal>
          <Reveal onMount delay={0.35} as="h1" className="m-0 font-serif text-[clamp(42px,5.4vw,76px)] font-medium leading-none text-miyu-cream">
            {t('Nos menus')}
          </Reveal>
          <Reveal onMount delay={0.5} as="p" className="m-0 max-w-[600px] text-[17px] font-light leading-[1.65] text-miyu-soft">
            {t('Un aperçu de chaque rubrique. Ouvrez le menu complet en PDF pour découvrir toute la sélection.')}
          </Reveal>
        </div>

        <m.div
          role="tablist"
          aria-label={t('Choisir un menu')}
          className="flex flex-wrap justify-center gap-2.5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65, ease: [0.2, 0.7, 0.2, 1] }}
        >
          {menus.map((menu, i) => {
            const selected = menu.id === active
            return (
              <button
                key={menu.id}
                id={`tab-${menu.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="menu-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => onSelect(menu.id)}
                onKeyDown={(e) => onKey(e, i)}
                className={`min-h-[46px] cursor-pointer rounded-full border px-6 font-sans text-sm font-semibold uppercase tracking-[0.14em] transition-colors md:text-[13px] ${
                  selected
                    ? 'border-miyu-gold bg-miyu-gold text-miyu-green'
                    : 'border-[rgba(239,198,136,0.5)] bg-transparent text-miyu-gold hover:bg-[rgba(239,198,136,0.14)]'
                }`}
              >
                {t(menu.label)}
              </button>
            )
          })}
        </m.div>
      </div>
    </section>
  )
}
