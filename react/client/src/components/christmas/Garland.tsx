// Guirlande : rangée de points dorés qui scintillent l'un après l'autre.
export default function Garland({ count = 11, className = '' }: { count?: number; className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center justify-center gap-3.5 ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={`garland-dot block rounded-full ${i % 2 ? 'h-1.5 w-1.5 bg-miyu-cream/70' : 'h-2 w-2 bg-miyu-gold'}`}
          style={{ animationDelay: `${(i % 4) * 0.35}s` }}
        />
      ))}
    </div>
  )
}
