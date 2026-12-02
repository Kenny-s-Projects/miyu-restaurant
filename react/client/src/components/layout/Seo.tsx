import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { PAGES, pageOf } from '../../seo'

// Met à jour le titre, la description et la langue quand on change de page sans recharger
// (le HTML pré-rendu les contient déjà au premier chargement).
export default function Seo() {
  const { pathname } = useLocation()
  useEffect(() => {
    const [path, lang] = pageOf(pathname)
    const meta = PAGES[path][lang]
    document.title = meta.title
    document.documentElement.lang = lang
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  }, [pathname])
  return null
}
