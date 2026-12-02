import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Page pré-rendue (build) : React reprend le HTML existant. En développement, ou avec un paramètre dans l'adresse
// (/menu?carte=vins : le HTML pré-rendu montre l'onglet par défaut), rendu classique.
if (root.firstElementChild && !window.location.search) hydrateRoot(root, app)
else {
  root.innerHTML = ''
  createRoot(root).render(app)
}
