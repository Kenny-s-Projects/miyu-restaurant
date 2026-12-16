// Neige dorée et crème qui tombe sur tout le site pendant la saison de Noël.
// Positions fixes (pas de hasard) pour que le HTML pré-rendu et le navigateur soient identiques.
// Coupée si le visiteur préfère moins d'animations (voir index.css).
const FLAKES = [
  [4, 5, 17, -2], [12, 3, 23, -12], [19, 4, 20, -6], [27, 5, 18, -15], [35, 3, 24, -4],
  [43, 4, 21, -10], [51, 5, 19, -1], [58, 3, 22, -17], [66, 4, 18, -8], [74, 5, 23, -13],
  [82, 3, 20, -3], [89, 4, 25, -19], [95, 5, 19, -9], [8, 3, 26, -21], [47, 3, 27, -24], [70, 3, 28, -5],
]

export default function Snowfall() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {FLAKES.map(([left, size, duration, delay], i) => (
        <span
          key={i}
          className="snow-flake absolute top-0 block rounded-full"
          style={{
            left: `${left}%`,
            width: size,
            height: size,
            background: i % 2 ? '#f4ecdd' : '#efc688',
            opacity: i % 2 ? 0.45 : 0.6,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </div>
  )
}
