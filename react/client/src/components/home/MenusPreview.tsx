import { highlights, menuById } from '../../datas/menus'
import { useTranslation } from '../../i18n/useTranslation'
import type { Highlight } from '../../types'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'

const CARDS = [
  { id: 'resto' as const, script: 'Le menu', title: 'Restaurant', coverAlt: 'Couverture du menu du restaurant' },
  { id: 'vins' as const, script: 'Sélection', title: 'Carte des vins', coverAlt: 'Couverture de la carte des vins' },
]

function Item({ item }: { item: Highlight }) {
  const { t, price } = useTranslation()
  return (
    <div className="flex justify-between gap-[18px] border-b border-gold-16 py-[15px]">
      <div className="min-w-0">
        <h4 className="m-0 text-sm font-semibold uppercase tracking-[0.1em] text-miyu-cream">{t(item.name)}</h4>
        <p className="m-0 mt-1 text-sm leading-normal text-miyu-muted">{t(item.description)}</p>
      </div>
      <div className="flex-none text-right">
        <p className="m-0 whitespace-nowrap font-serif text-xl font-semibold text-miyu-gold">{price(item.price)}</p>
        {item.glass && (
          <p className="m-0 mt-0.5 whitespace-nowrap text-xs text-miyu-muted">
            {t('Verre')} · {price(item.glass)}
          </p>
        )}
      </div>
    </div>
  )
}

// Aperçu de la carte : sélection du restaurant et des vins, avec liens vers les menus PDF.
export default function MenusPreview() {
  const { t, to } = useTranslation()
  return (
    <section className="bg-miyu-dark px-6 py-[100px]">
      <div className="mx-auto flex max-w-site flex-col gap-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-[640px] flex-col gap-3">
            <p className="m-0 text-[13px] uppercase tracking-[0.32em] text-miyu-gold">{t('La carte')}</p>
            <Reveal as="h2" className="m-0 font-serif text-[clamp(36px,4vw,56px)] font-medium leading-[1.05] text-miyu-cream">
              {t('Le restaurant & les grands vins')}
            </Reveal>
          </div>
          <Button to={to('/menu')}>{t('Voir toute la carte')}</Button>
        </div>

        <div className="flex flex-wrap gap-6">
          {CARDS.map((c) => {
            const menu = menuById(c.id)
            return (
              <Reveal
                key={c.id}
                as="article"
                className="flex min-w-0 flex-[1_1_460px] flex-col gap-[22px] rounded-[22px] border border-[rgba(239,198,136,0.28)] bg-miyu-green p-[22px] transition duration-300 md:p-8 md:hover:-translate-y-1.5 md:hover:shadow-lift"
              >
                <div className="flex items-center gap-[18px]">
                  <div className="h-[100px] w-[72px] flex-none overflow-hidden rounded-lg border border-[rgba(239,198,136,0.35)]">
                    <img src={menu.cover} alt={t(c.coverAlt)} className="block h-full w-full object-cover" />
                  </div>
                  <div>
                    <p className="text-gold m-0 font-script text-4xl leading-none">{t(c.script)}</p>
                    <h3 className="m-0 mt-1 font-serif text-[32px] font-semibold text-miyu-cream">{t(c.title)}</h3>
                  </div>
                </div>
                <div>
                  {highlights[c.id].map((item) => (
                    <Item key={item.name} item={item} />
                  ))}
                </div>
                <a
                  href={menu.pdf}
                  target="_blank"
                  rel="noopener"
                  className="self-start border-b border-[rgba(239,198,136,0.5)] pb-[3px] text-[13px] uppercase tracking-[0.12em]"
                >
                  {t('Menu complet (PDF) ↗')}
                </a>
              </Reveal>
            )
          })}
        </div>

        <div className="flex justify-center">
          <Button variant="outline" to={to('/menu')} className="min-h-12 px-7 text-center !tracking-[0.14em]">
            {t('Menu lounge, cocktails et toutes nos boissons →')}
          </Button>
        </div>
      </div>
    </section>
  )
}
