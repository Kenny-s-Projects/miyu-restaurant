import { useLocation } from 'react-router-dom'
import en from './en.json'
import type { Lang } from '../types'

const EN = en as Record<string, string>

// Traduction « texte français exact → texte anglais » : t('Réserver') renvoie 'Book' sur /en/.
// Remplie et testée à l'étape 4 (scripts/check-translations.ts bloque le build s'il manque un texte).
export function useTranslation() {
  const { pathname } = useLocation()
  const lang: Lang = /^\/en(\/|$)/.test(pathname) ? 'en' : 'fr'
  const t = (fr: string) => (lang === 'en' ? (EN[fr] ?? fr) : fr)
  const to = (path: string) => (lang === 'en' ? '/en' + (path === '/' ? '/' : path) : path)
  return { lang, t, to }
}
