// ReservationModal — fenêtre de réservation : vérification, e-mail via l'API, puis WhatsApp du gérant, écran « Merci ».
// À remplir à l'étape 9 (pour l'instant les boutons « Réserver » l'ouvrent mais elle n'affiche encore rien).
export default function ReservationModal({ open }: { open: boolean; onClose: () => void }) {
  if (!open) return null
  return <div data-todo="ReservationModal" hidden />
}
