import { bottles } from '../../datas/bottles'
import { useTranslation } from '../../i18n/useTranslation'
import Reveal from '../ui/Reveal'

// « Collection prestige » : grandes bouteilles (affichée sous l'onglet Bar & boissons).
export default function CollectionProduct() {
  const { t, price } = useTranslation()
  return (
    <div className="flex flex-col gap-[18px] pt-3">
      <p className="text-gold m-0 font-script text-[40px] leading-none">{t('Collection prestige')}</p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-4">
        {bottles.map((b, i) => (
          <Reveal key={b.name} y={20} delay={i * 0.05} className="overflow-hidden rounded-[14px] bg-[#f9f5ec] text-miyu-green">
            <img
              src={b.image}
              alt={`${t('Bouteille')} ${b.name}`}
              className="block aspect-[482/850] w-full object-cover object-[center_35%] md:aspect-auto md:h-[190px]"
            />
            <div className="px-3.5 py-3">
              <p className="m-0 text-sm font-semibold leading-[1.3] md:text-[13px]">{b.name}</p>
              <p className="m-0 mt-1 font-serif text-[19px] font-semibold">{price(b.price)}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
