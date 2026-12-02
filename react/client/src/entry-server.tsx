// Rendu côté serveur utilisé par scripts/prerender.ts pour générer le HTML de chaque page au build.
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'

export { PAGES, headTags, localPath, SITE } from './seo'

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )
}
