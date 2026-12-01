// Limite simple en mémoire : `max` demandes par adresse IP sur `windowMs` (par défaut 5 par 10 minutes).
import type { RequestHandler } from 'express'
import { langOf, MSG } from '../utils/validation.js'

export function rateLimit({ max = 5, windowMs = 600_000 } = {}): RequestHandler {
  const hits = new Map<string, number[]>()
  return (req, res, next) => {
    const now = Date.now()
    const ip = req.ip ?? 'inconnue'
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs)
    recent.push(now)
    hits.set(ip, recent)
    if (hits.size > 5000) hits.clear() // garde-fou mémoire
    if (recent.length > max) {
      res.status(429).json({ ok: false, error: MSG[langOf(req.body)].tooMany })
      return
    }
    next()
  }
}
