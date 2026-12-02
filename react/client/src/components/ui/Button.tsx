import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'gold' | 'outline'
type Size = 'md' | 'lg'

interface Props {
  children: ReactNode
  variant?: Variant
  size?: Size
  /** Lien interne (react-router) */
  to?: string
  /** Lien externe ou ancre */
  href?: string
  external?: boolean
  onClick?: () => void
  className?: string
}

const variants: Record<Variant, string> = {
  gold: 'btn-gold font-semibold',
  outline: 'border border-gold-55 text-miyu-gold hover:bg-[rgba(239,198,136,0.08)]',
}
const sizes: Record<Size, string> = {
  md: 'min-h-[50px] px-[30px] text-sm md:text-[13px]',
  lg: 'min-h-[52px] px-[34px] text-sm',
}

/** Bouton pilule MIYU : or ou contour, en lien interne, lien externe ou bouton. */
export default function Button({ children, variant = 'gold', size = 'md', to, href, external, onClick, className = '' }: Props) {
  const cls = `inline-flex items-center justify-center gap-3 rounded-full uppercase tracking-[0.14em] transition ${variants[variant]} ${sizes[size]} ${className}`
  if (to) return <Link to={to} className={cls}>{children}</Link>
  if (href)
    return (
      <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>
        {children}
      </a>
    )
  return (
    <button type="button" onClick={onClick} className={`${cls} cursor-pointer bg-transparent ${variant === 'gold' ? 'border-0' : ''}`}>
      {children}
    </button>
  )
}
