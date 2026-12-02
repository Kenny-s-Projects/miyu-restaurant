import { createContext, useContext, useState, type ReactNode } from 'react'
import type { BookingDraft } from '../../datas/booking'
import ReservationModal from './ReservationModal'

// Ouverture de la fenêtre de réservation depuis n'importe quel bouton : const { open } = useReservation()
// open() ou open({ nom, date, … }) pour pré-remplir (barre de réservation de la page Contact).
const Ctx = createContext<{ open: (draft?: BookingDraft) => void }>({ open: () => {} })

export function ReservationProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<BookingDraft | null>(null)
  return (
    <Ctx.Provider value={{ open: (d) => setDraft(d && typeof d === 'object' && !('nativeEvent' in d) ? { ...d } : {}) }}>
      {children}
      <ReservationModal draft={draft} onClose={() => setDraft(null)} />
    </Ctx.Provider>
  )
}

export const useReservation = () => useContext(Ctx)
