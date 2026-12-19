import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { carte } from '../../datas/carte'
import { isOrderingOpen } from '../../datas/order'
import type { OrderItem } from '../../types'

// Panier de la commande en ligne. Une ligne = un produit, ou un produit « au verre » (clé « id:verre »).
// Le panier est gardé dans le navigateur du visiteur (localStorage) pour survivre à un rechargement.

export interface CartLine {
  key: string
  item: OrderItem
  glass: boolean
  unit: number
  qty: number
}

interface OrderState {
  lines: CartLine[]
  count: number
  total: number
  qty: (key: string) => number
  setQty: (key: string, qty: number) => void
  clear: () => void
  /** null tant que le navigateur n'a pas vérifié l'heure (HTML pré-rendu) */
  open: boolean | null
  drawer: boolean
  setDrawer: (v: boolean) => void
}

const STORAGE = 'miyu-panier'
const ITEMS = new Map(carte.flatMap((m) => m.categories.flatMap((c) => c.items)).map((i) => [i.id, i]))

const Ctx = createContext<OrderState | null>(null)

export function OrderProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Record<string, number>>({})
  const [open, setOpen] = useState<boolean | null>(null)
  const [drawer, setDrawer] = useState(false)

  // Panier sauvegardé + vérification de l'heure (chaque minute), seulement dans le navigateur.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE) || '{}')
      if (saved && typeof saved === 'object') setCart(saved)
    } catch {
      /* stockage indisponible : panier vide */
    }
    const tick = () => setOpen(isOrderingOpen())
    tick()
    const id = setInterval(tick, 60e3)
    return () => clearInterval(id)
  }, [])

  const save = (next: Record<string, number>) => {
    setCart(next)
    try {
      localStorage.setItem(STORAGE, JSON.stringify(next))
    } catch {
      /* ignoré */
    }
  }

  const lines = useMemo(
    () =>
      Object.entries(cart).flatMap(([key, qty]): CartLine[] => {
        const [id, mode] = key.split(':')
        const item = ITEMS.get(id)
        const glass = mode === 'verre'
        const unit = item && (glass ? item.glass : item.price)
        return item && unit && qty > 0 ? [{ key, item, glass, unit, qty }] : []
      }),
    [cart],
  )

  const value: OrderState = {
    lines,
    count: lines.reduce((n, l) => n + l.qty, 0),
    total: lines.reduce((n, l) => n + l.qty * l.unit, 0),
    qty: (key) => cart[key] ?? 0,
    setQty: (key, qty) => {
      const next = { ...cart }
      if (qty > 0) next[key] = Math.min(qty, 99)
      else delete next[key]
      save(next)
    },
    clear: () => save({}),
    open,
    drawer,
    setDrawer,
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useOrder() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useOrder hors de OrderProvider')
  return v
}
