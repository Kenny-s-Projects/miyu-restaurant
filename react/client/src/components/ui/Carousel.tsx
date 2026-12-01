import type { ReactNode } from 'react'

/**
 * Sur téléphone : défilement horizontal avec aimantation (chaque enfant prend 84 % de la largeur).
 * Sur ordinateur (md+) : la mise en page passée dans `desktop` (grille, flex…).
 */
export default function Carousel({ children, desktop, className = '' }: { children: ReactNode; desktop: string; className?: string }) {
  return (
    <div
      className={`no-scrollbar -mx-6 flex snap-x snap-mandatory scroll-px-6 gap-3.5 overflow-x-auto px-6 pb-2 max-md:[&>*]:shrink-0 max-md:[&>*]:basis-[84%] max-md:[&>*]:snap-start md:mx-0 md:overflow-visible md:px-0 md:pb-0 ${desktop} ${className}`}
    >
      {children}
    </div>
  )
}
