import { useEffect, useRef } from 'react'

// Vidéo de fond du héro (saison de Noël) : discrète, floutée et assombrie, sans son.
// Mise en pause si le visiteur préfère moins d'animations (l'image fixe reste affichée).
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) v.pause()
    else {
      v.muted = true // React n'écrit pas « muted » dans le HTML pré-rendu : on le force avant de lancer la lecture
      v.play().catch(() => {})
    }
  }, [])
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full scale-105 object-cover opacity-60 blur-[2px]"
        src="/videos/hero-noel.mp4"
        poster="/images/hero-noel-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
      <div className="absolute inset-0 bg-[rgba(2,45,51,0.72)]" />
      <div className="arches-lines absolute inset-0 opacity-70" />
    </div>
  )
}
