// Service du site React construit (client/dist) : pages pré-rendues, images, icônes, menus PDF, galerie.
import express, { type Express } from 'express'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

/** Dossier du site construit : react/client/dist (même chemin relatif depuis src/ et depuis dist/). */
export const DEFAULT_SITE_DIR = fileURLToPath(new URL('../../client/dist', import.meta.url))

// Anciennes adresses du site (avant React) → nouvelles, pour les liens et aperçus déjà partagés.
const LEGACY_ICONS: Record<string, string> = {
  'apercu-lien.jpg': '/icons/og-image.jpg',
  'favicon-32.png': '/icons/favicon-32.png',
  'favicon-192.png': '/icons/favicon-192.png',
  'apple-touch-icon.png': '/icons/apple-touch-icon.png',
}

export function serveSite(app: Express, dir = DEFAULT_SITE_DIR) {
  if (!existsSync(dir)) {
    console.warn(`Site construit introuvable (${dir}) : lancer « npm run build ». Seule l'API est servie.`)
    return
  }

  // Pages masquées : non indexées par les moteurs de recherche.
  app.use(['/lounge', '/en/lounge', '/galerie'], (_req, res, next) => {
    res.set('X-Robots-Tag', 'noindex, nofollow')
    next()
  })

  // Pages pré-rendues sans « / » final : /menu → menu.html, /en/contact → en/contact.html.
  // (express.static voit le dossier menu/ et ne tente pas menu.html.) Adresses simples uniquement.
  app.get(/^\/[a-z0-9-]+(\/[a-z0-9-]+)*$/i, (req, res, next) => {
    const file = join(dir, req.path + '.html')
    if (!existsSync(file)) return next()
    res.set('Cache-Control', 'public, max-age=300')
    res.sendFile(file)
  })

  app.use(
    express.static(dir, {
      extensions: ['html'], // /menu → menu.html
      index: 'index.html',
      redirect: false, // /menu sert menu.html (adresse officielle, sans « / » final)
      setHeaders(res, path) {
        if (path.includes('/assets/')) res.set('Cache-Control', 'public, max-age=31536000, immutable') // fichiers Vite avec empreinte
        else if (path.endsWith('.html')) res.set('Cache-Control', 'public, max-age=300')
        else res.set('Cache-Control', 'public, max-age=86400')
      },
    }),
  )

  // Dossier sans page .html équivalente (ex. /galerie) → /galerie/
  app.use((req, res, next) => {
    if (!req.path.endsWith('/') && existsSync(`${dir}${req.path}/index.html`) && !existsSync(`${dir}${req.path}.html`))
      return res.redirect(301, req.path + '/')
    next()
  })

  // Anciennes adresses → nouvelles (redirections permanentes).
  app.get('/favicon.ico', (_req, res) => res.redirect(301, '/icons/favicon-32.png'))
  app.get('/assets/:file', (req, res, next) => {
    const file = req.params.file
    if (LEGACY_ICONS[file]) return res.redirect(301, LEGACY_ICONS[file])
    if (/^[a-z0-9][a-z0-9._-]*\.(jpe?g|webp|png)$/i.test(file) && existsSync(`${dir}/images/${file}`)) return res.redirect(301, `/images/${file}`)
    next()
  })
  app.get(['/index.html', '/en', '/en/index.html'], (req, res) => res.redirect(301, req.path.startsWith('/en') ? '/en/' : '/'))

  // Adresse inconnue : retour à l'accueil (dans la bonne langue), comme sur l'ancien site.
  app.use((req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return res.status(405).set('Allow', 'GET, HEAD').end()
    res.redirect(302, req.path.startsWith('/en/') ? '/en/' : '/')
  })
}
