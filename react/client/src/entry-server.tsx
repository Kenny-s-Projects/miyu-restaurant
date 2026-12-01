// Rendu côté serveur utilisé par scripts/prerender.ts pour générer le HTML de chaque page (étape 10).
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )
}
