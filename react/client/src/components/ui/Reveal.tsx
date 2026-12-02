import type { ReactNode } from 'react'
import { m } from 'motion/react'

interface Props {
  children: ReactNode
  /** Délai en secondes */
  delay?: number
  /** Décalage vertical de départ en px */
  y?: number
  /** true : anime dès l'affichage (haut de page) ; false : quand l'élément entre à l'écran */
  onMount?: boolean
  className?: string
  as?: 'div' | 'section' | 'article' | 'p' | 'h1' | 'h2'
}

/** Apparition en fondu vers le haut (Motion). Désactivée si l'utilisateur préfère moins d'animations. */
export default function Reveal({ children, delay = 0, y = 32, onMount = false, className, as = 'div' }: Props) {
  const Tag = m[as]
  const target = { opacity: 1, y: 0 }
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      {...(onMount ? { animate: target } : { whileInView: target, viewport: { once: true, margin: '0px 0px -10% 0px' } })}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </Tag>
  )
}
