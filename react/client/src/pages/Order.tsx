import { useMemo, useState } from 'react'
import { carte } from '../datas/carte'
import { fcfa } from '../datas/order'
import { useTranslation } from '../i18n/useTranslation'
import { useOrder } from '../components/order/OrderContext'
import QtyStepper from '../components/order/QtyStepper'
import type { OrderItem, OrderMenu } from '../types'

// Recherche sans accents ni majuscules : « cafe » trouve « Café ».
const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

function ItemRow({ item, open }: { item: OrderItem; open: boolean | null }) {
  const { t } = useTranslation()
  const rows: [string, string, number | null][] = [[item.id, item.glass ? t('Bouteille') : '', item.price]]
  if (item.glass) rows.push([item.id + ':verre', t('Verre'), item.glass])
  return (
    <li className="flex flex-col gap-2 border-b border-gold-10 py-3.5 last:border-b-0">
      <p className="m-0 font-serif text-[19px] leading-snug text-miyu-cream">{item.name}</p>
      {rows.map(([key, label, price]) => (
        <div key={key} className="flex min-h-9 items-center justify-between gap-3">
          <span className="text-[15px] text-miyu-gold">
            {label && <span className="mr-2 text-xs uppercase tracking-[0.14em] text-miyu-muted">{label}</span>}
            {price === null ? t('Prix à confirmer') : `${fcfa(price)} M`}
          </span>
          {open && price !== null && <QtyStepper id={key} label={item.name + (key.endsWith(':verre') ? ` (${t('Verre')})` : '')} />}
        </div>
      ))}
    </li>
  )
}

// Commande en ligne : toute la carte, panier, envoi sur WhatsApp. Hors des heures (12h–23h), la carte reste
// consultable mais les boutons de commande sont masqués.
export default function Order() {
  const { t } = useTranslation()
  const { open, count, total, setDrawer } = useOrder()
  const [menuId, setMenuId] = useState<OrderMenu['id']>('resto')
  const [q, setQ] = useState('')
  const menu = carte.find((x) => x.id === menuId)!

  // Avec une recherche : toutes les cartes ; sans : la carte choisie.
  const shown = useMemo(() => {
    const k = norm(q.trim())
    if (!k) return menu.categories.map((c) => ({ ...c, key: menu.id + c.title }))
    return carte.flatMap((mn) =>
      mn.categories
        .map((c) => ({ ...c, key: mn.id + c.title, items: c.items.filter((i) => norm(i.name + ' ' + c.title).includes(k)) }))
        .filter((c) => c.items.length),
    )
  }, [menu, q])

  return (
    <>
      <section className="bg-arches px-6 pb-10 pt-14 md:pt-20">
        <div className="mx-auto flex max-w-site flex-col items-center gap-4 text-center">
          <p className="text-gold m-0 font-script text-5xl leading-none">{t('À emporter ou livré')}</p>
          <h1 className="m-0 font-serif text-[clamp(40px,5vw,68px)] font-medium leading-[1.02] text-miyu-cream">{t('Commander en ligne')}</h1>
          <p className="m-0 max-w-[600px] text-base leading-relaxed text-miyu-soft">
            {t('Choisissez vos plats et vos boissons, puis envoyez votre commande à MIYU sur WhatsApp.')}
          </p>
          <ul className="m-0 flex list-none flex-wrap justify-center gap-2.5 p-0 text-xs uppercase tracking-[0.14em] text-miyu-gold">
            <li className="rounded-full border border-gold-30 px-3.5 py-1.5">{t('Commandes de 12h à 23h')}</li>
            <li className="rounded-full border border-gold-30 px-3.5 py-1.5">{t('Livraison offerte')}</li>
            <li className="rounded-full border border-gold-30 px-3.5 py-1.5">{t('Sans minimum de commande')}</li>
          </ul>
          {open === false && (
            <p role="status" className="m-0 mt-2 max-w-[600px] rounded-2xl border border-gold-45 bg-[rgba(239,198,136,0.08)] px-5 py-3.5 text-[15px] leading-relaxed text-miyu-cream">
              {t('Les commandes en ligne sont ouvertes de 12h à 23h. En attendant, découvrez notre carte.')}
            </p>
          )}
        </div>
      </section>

      <section className="bg-miyu-green px-6 pb-[110px]">
        <div className="mx-auto flex max-w-[900px] flex-col gap-6">
          <div className="sticky top-0 z-20 -mx-6 flex flex-col gap-3 border-b border-gold-16 bg-miyu-green/95 px-6 py-3 backdrop-blur">
            <div role="tablist" aria-label={t('Cartes')} className="no-scrollbar flex gap-2 overflow-x-auto">
              {carte.map((mn) => (
                <button
                  key={mn.id}
                  type="button"
                  role="tab"
                  aria-selected={!q && mn.id === menuId}
                  onClick={() => {
                    setMenuId(mn.id)
                    setQ('')
                  }}
                  className={`min-h-10 shrink-0 cursor-pointer rounded-full border px-4 text-[13px] font-semibold uppercase tracking-[0.1em] ${!q && mn.id === menuId ? 'btn-gold border-transparent' : 'border-gold-45 bg-transparent text-miyu-gold'}`}
                >
                  {t(mn.label)}
                </button>
              ))}
            </div>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t('Rechercher un plat ou une boisson')}
              aria-label={t('Rechercher un plat ou une boisson')}
              className="box-border min-h-11 w-full rounded-full border border-gold-30 bg-[rgba(1,31,36,0.6)] px-4 font-sans text-[15px] text-miyu-cream placeholder:text-miyu-muted focus:outline focus:outline-2 focus:outline-miyu-gold"
            />
            {!q && (
              <nav aria-label={t('Catégories')} className="no-scrollbar flex gap-4 overflow-x-auto whitespace-nowrap text-xs uppercase tracking-[0.12em]">
                {menu.categories.map((c, i) => (
                  <a key={c.title} href={`#cat-${i}`} className="!text-miyu-muted hover:!text-miyu-gold">
                    {t(c.title)}
                  </a>
                ))}
              </nav>
            )}
          </div>

          {shown.length === 0 && <p className="m-0 py-10 text-center text-miyu-muted">{t('Aucun résultat.')}</p>}
          {shown.map((c, i) => (
            <div key={c.key} id={q ? undefined : `cat-${i}`} className="scroll-mt-[190px] rounded-[22px] border border-gold-20 bg-miyu-dark px-5 py-2 md:px-7">
              <h2 className="m-0 border-b border-gold-16 py-4 font-serif text-[26px] font-medium text-miyu-gold">{t(c.title)}</h2>
              <ul className="m-0 list-none p-0">
                {c.items.map((item) => (
                  <ItemRow key={item.id} item={item} open={open} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {open && count > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold-30 bg-miyu-dark/95 px-4 py-3 backdrop-blur md:hidden">
          <button type="button" onClick={() => setDrawer(true)} className="btn-gold flex min-h-[50px] w-full cursor-pointer items-center justify-between rounded-full border-0 px-6 text-sm font-semibold uppercase tracking-[0.1em]">
            <span>{t('Voir mon panier')} ({count})</span>
            <span className="tabular-nums">{fcfa(total)} M</span>
          </button>
        </div>
      )}
    </>
  )
}
