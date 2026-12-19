import { useSearchParams } from 'react-router-dom'
import { m } from 'motion/react'
import HeroSection from '../components/menu/HeroSection'
import TitleMenu from '../components/menu/TitleMenu'
import CardMenu from '../components/menu/CardMenu'
import CTAMenu from '../components/menu/CTAMenu'
import CollectionProduct from '../components/menu/CollectionProduct'
import { menus } from '../datas/menus'
import OrderBanner from '../components/order/OrderBanner'
import type { MenuId } from '../types'

export default function Menu() {
  const [params, setParams] = useSearchParams()
  const menu = menus.find((x) => x.id === params.get('carte')) ?? menus[0]
  const select = (id: MenuId) => setParams(id === 'resto' ? {} : { carte: id }, { replace: true, preventScrollReset: true })

  return (
    <>
      <HeroSection active={menu.id} onSelect={select} />
      <OrderBanner className="bg-miyu-green pb-12" />
      <section className="bg-miyu-green px-6 pb-[100px]">
        <m.div
          key={menu.id}
          id="menu-panel"
          role="tabpanel"
          aria-labelledby={`tab-${menu.id}`}
          className="mx-auto flex max-w-site flex-col gap-8"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <TitleMenu menu={menu} />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
            {menu.sections.map((section) => (
              <CardMenu key={section.title} section={section} />
            ))}
          </div>
          {menu.id === 'boissons' && <CollectionProduct />}
          <CTAMenu menu={menu} />
        </m.div>
      </section>
    </>
  )
}
