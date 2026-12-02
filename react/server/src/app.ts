// Application Express : API MIYU. En production (étape 11), elle servira aussi le site construit (client/dist).
import express, { type ErrorRequestHandler } from 'express'
import { reservationRouter } from './routes/reservation.js'
import type { Env, FetchLike } from './types.js'
import { MSG } from './utils/validation.js'

export interface AppOptions {
  env?: Env
  fetchImpl?: FetchLike
  limit?: { max: number; windowMs: number }
}

export function createApp({ env = process.env, fetchImpl = fetch, limit }: AppOptions = {}) {
  const app = express()
  app.disable('x-powered-by')
  app.set('trust proxy', true) // derrière le CDN Hostinger : l'IP du visiteur vient de X-Forwarded-For

  // En-têtes de sécurité (repris du serveur actuel).
  app.use((_req, res, next) => {
    res.set({
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'X-Frame-Options': 'SAMEORIGIN',
    })
    next()
  })

  app.get('/healthz', (_req, res) => {
    res.json({ ok: true })
  })

  app.use('/api/reservation', express.json({ limit: '10kb' }), reservationRouter(env, fetchImpl, limit))
  app.all('/api/reservation', (_req, res) => {
    res.status(405).json({ ok: false, error: 'Méthode non autorisée.' })
  })

  // JSON illisible ou trop volumineux → réponse propre au lieu d'une page d'erreur Express.
  const onError: ErrorRequestHandler = (err, _req, res, _next) => {
    const status = err?.type === 'entity.too.large' ? 413 : 400
    res.status(status).json({ ok: false, error: status === 413 ? 'Requête trop volumineuse.' : MSG.fr.invalid })
  }
  app.use(onError)
  return app
}
