import LoungeHero from '../components/lounge/LoungeHero'
import LoungeSpaces from '../components/lounge/LoungeSpaces'
import LoungeEvents from '../components/lounge/LoungeEvents'

// Page Lounge & Rooftop : masquée (aucun lien n'y mène, non indexée), accessible seulement par /lounge.
// Pour la réactiver : ajouter { path: '/lounge', label: 'Lounge' } dans components/layout/Header.tsx.
export default function Lounge() {
  return (
    <div className="bg-[#010e10]">
      <LoungeHero />
      <LoungeSpaces />
      <LoungeEvents />
    </div>
  )
}
