// Contrôle des traductions : tout texte affiché doit avoir sa version anglaise dans src/i18n/en.json.
// Vérifie (1) les t('…') écrits dans les composants et (2) les textes des données (src/datas).
// Lancé avant chaque build : s'il manque une traduction, le build s'arrête et liste les textes.
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import en from '../src/i18n/en.json' with { type: 'json' }
import { menus, highlights } from '../src/datas/menus'
import { bottles } from '../src/datas/bottles'
import { events, loungeSlides } from '../src/datas/events'
import { contact } from '../src/datas/contact'
import { banner, brunch, christmas, noelDay, noelDinner } from '../src/datas/christmas'
import { carte } from '../src/datas/carte'

const EN = en as Record<string, string>
const SRC = new URL('../src', import.meta.url).pathname
const missing = new Map<string, string>() // texte → où

// 1. Appels t('…') / t("…") dans les fichiers .tsx et .ts
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? files(join(dir, f)) : /\.tsx?$/.test(f) ? [join(dir, f)] : []))
for (const file of files(SRC)) {
  const code = readFileSync(file, 'utf8')
  for (const [, q, text] of code.matchAll(/\bt\((['"])((?:\\.|(?!\1).)+)\1\)/g)) {
    const s = text.replace(new RegExp('\\\\' + q, 'g'), q)
    if (!(s in EN)) missing.set(s, relative(SRC, file))
  }
}

// 2. Textes des données (champs affichés à l'écran)
const FIELDS = new Set(['label', 'kicker', 'title', 'intro', 'name', 'description', 'when', 'alt', 'moreText'])
const walk = (v: unknown, where: string) => {
  if (Array.isArray(v)) v.forEach((x) => walk(x, where))
  else if (v && typeof v === 'object')
    for (const [k, x] of Object.entries(v)) {
      if (typeof x === 'string' && x && (FIELDS.has(k) || (k === 'price' && /^dès /.test(x))) && !(x in EN)) missing.set(x, where)
      else walk(x, where)
    }
}
walk(menus, 'datas/menus.ts')
walk(highlights, 'datas/menus.ts')
walk(bottles, 'datas/bottles.ts')
walk(events, 'datas/events.ts')
walk(loungeSlides, 'datas/events.ts')
// Saison de Noël : tous les textes des données, plus le libellé du compte à rebours
const xmasTexts = (v: unknown): string[] =>
  typeof v === 'string' ? [v] : Array.isArray(v) ? v.flatMap(xmasTexts) : v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => (['image', 'date', 'countdownTo'].includes(k) ? [] : xmasTexts(x))) : []
for (const s of [...xmasTexts([banner, brunch, noelDay, noelDinner, christmas.bookBefore]), 'Noël chez MIYU dans']) if (!(s in EN)) missing.set(s, 'datas/christmas.ts')
// Commande en ligne : noms des cartes et des catégories (les noms de produits restent en français)
for (const mn of carte) for (const s of [mn.label, ...mn.categories.map((c) => c.title)]) if (!(s in EN)) missing.set(s, 'datas/carte.ts')
for (const s of [...contact.addressLines, ...contact.hours]) if (!(s in EN)) missing.set(s, 'datas/contact.ts')
for (const s of ['plat', 'plats', 'réf.', 'autres dans le menu complet']) if (!(s in EN)) missing.set(s, 'i18n/useTranslation.ts')

if (missing.size) {
  console.error(`Textes sans traduction anglaise (à ajouter dans src/i18n/en.json) : ${missing.size}`)
  for (const [s, where] of missing) console.error(`  - ${JSON.stringify(s)}   (${where})`)
  process.exit(1)
}
console.log(`Traductions : OK (${Object.keys(EN).length} textes)`)
