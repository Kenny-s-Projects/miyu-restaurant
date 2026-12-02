// Pré-rendu : génère le HTML de chaque page (FR et EN) à partir de l'application React, avec son <head>
// (titre, description, liens FR/EN, aperçu WhatsApp/Facebook). Google et les aperçus de liens lisent ce HTML ;
// dans le navigateur, React reprend la page (hydratation).
// Lancé par « npm run build » après « vite build » (client → dist) et « vite build --ssr » (→ dist-ssr).
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssr = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href)
const { render, headTags, localPath, PAGES, SITE } = ssr as typeof import('../src/entry-server')

const template = readFileSync(join(dist, 'index.html'), 'utf8')
const urls: string[] = []

for (const path of Object.keys(PAGES)) {
  for (const lang of ['fr', 'en'] as const) {
    const url = localPath(path, lang)
    const html = template
      .replace('<html lang="fr">', `<html lang="${lang}">`)
      .replace('<!--head-->', headTags(path, lang))
      .replace('<!--app-html-->', render(url))
    // /menu → dist/menu/index.html et dist/menu.html : la page est trouvée avec ou sans « / » final,
    // quel que soit le serveur (Express, aperçu Vite, hébergeur statique).
    const file = join(dist, url, 'index.html')
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, html)
    if (!url.endsWith('/')) writeFileSync(join(dist, url + '.html'), html)
    if (!PAGES[path][lang].noindex) urls.push(url)
    console.log(`pré-rendu ${url.padEnd(12)} → ${file.replace(root + '/', '')}`)
  }
}

// Plan du site et consignes pour les moteurs de recherche.
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n') +
    `\n</urlset>\n`,
)
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nDisallow: /galerie/\nDisallow: /lounge\nDisallow: /en/lounge\n\nSitemap: ${SITE}/sitemap.xml\n`)
rmSync(join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`OK : ${urls.length} pages indexables, sitemap.xml et robots.txt écrits`)
