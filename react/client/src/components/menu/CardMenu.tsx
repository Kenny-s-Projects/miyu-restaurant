import { useTranslation } from '../../i18n/useTranslation'
import type { MenuSection } from '../../types'
import Reveal from '../ui/Reveal'

// Une rubrique de la carte : titre, nombre de références, quelques plats avec leur prix, et le renvoi au PDF.
export default function CardMenu({ section }: { section: MenuSection }) {
  const { t, price, count, more } = useTranslation()
  return (
    <Reveal
      as="article"
      y={24}
      className="flex flex-col rounded-[18px] border border-[rgba(239,198,136,0.22)] bg-miyu-dark p-6 transition duration-300 md:hover:-translate-y-1.5 md:hover:shadow-lift"
    >
      <div className="flex items-baseline justify-between gap-3 border-b border-gold-30 pb-3">
        <h3 className="text-gold m-0 font-serif text-[26px] font-semibold leading-[1.1]">{t(section.title)}</h3>
        <p className="m-0 flex-none text-[13px] tracking-[0.08em] text-miyu-muted md:text-xs">{count(section)}</p>
      </div>
      {section.items.map((item) => (
        <div key={item.name} className="flex justify-between gap-3.5 border-b border-gold-10 py-3">
          <p className="m-0 min-w-0 text-[15px] leading-[1.45] text-miyu-ink md:text-sm">{t(item.name)}</p>
          <p className="m-0 flex-none whitespace-nowrap text-[15px] font-semibold text-miyu-gold md:text-sm">{price(item.price)}</p>
        </div>
      ))}
      <p className="m-0 mt-3 text-sm text-miyu-muted md:text-[13px]">{more(section)}</p>
    </Reveal>
  )
}
