import { useLocation } from 'react-router-dom'
import en from './en.json'
import type { Lang, MenuSection } from '../types'

const EN = en as Record<string, string>

/** Langue d'après l'adresse : /en/... = anglais, le reste = français. */
export const langOf = (pathname: string): Lang => (/^\/en(\/|$)/.test(pathname) ? 'en' : 'fr')

/** Traduit un texte français exact (clé de en.json). Sans traduction, le texte français est gardé. */
export const translate = (lang: Lang, fr: string) => (lang === 'en' ? (EN[fr] ?? fr) : fr)

/**
 * Traduction « texte français → anglais » :
 *   t('Réserver')          → 'Book' sur /en/
 *   price('dès 15 000')    → 'from 15 000 M'
 *   to('/menu')            → '/en/menu' sur /en/
 *   switchTo               → même page dans l'autre langue
 */
export function useTranslation() {
  const { pathname } = useLocation()
  const lang = langOf(pathname)
  const t = (fr: string) => translate(lang, fr)
  const to = (path: string) => (lang === 'en' ? (path === '/' ? '/en/' : '/en' + path) : path)
  const bare = pathname.replace(/^\/en(?=\/|$)/, '') || '/'
  const switchTo = lang === 'en' ? bare : bare === '/' ? '/en/' : '/en' + bare
  const price = (p: string) => (p ? `${t(p)} M` : '')
  const count = (s: MenuSection) => `${s.total} ${t(s.unit === 'réf.' ? 'réf.' : s.total > 1 ? 'plats' : 'plat')}`
  const more = (s: MenuSection) =>
    s.moreText ? t(s.moreText) : s.total > s.items.length ? `+ ${s.total - s.items.length} ${t('autres dans le menu complet')}` : ''
  return { lang, t, to, switchTo, price, count, more }
}
