import { createContext, useContext, useState, type ReactNode } from 'react'
import ReservationModal from './ReservationModal'

// Ouverture de la fenêtre de réservation depuis n'importe quel bouton « Réserver » : const { open } = useReservation()
const Ctx = createContext<{ open: () => void }>({ open: () => {} })

export function ReservationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false)
  return (
    <Ctx.Provider value={{ open: () => setOpen(true) }}>
      {children}
      <ReservationModal open={isOpen} onClose={() => setOpen(false)} />
    </Ctx.Provider>
  )
}

export const useReservation = () => useContext(Ctx)
