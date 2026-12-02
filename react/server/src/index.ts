// Démarrage de l'API MIYU.
import { createApp } from './app.js'

// En local, lit server/.env s'il existe (Node ≥ 20.12) ; en production, les variables viennent de hPanel.
try {
  process.loadEnvFile()
} catch {
  /* pas de fichier .env : rien à faire */
}

const PORT = Number(process.env.PORT) || 10000
createApp().listen(PORT, () => console.log(`MIYU API sur le port ${PORT}`))
