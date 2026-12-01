// POST /api/reservation
import { Router } from 'express'
import { rateLimit } from '../middlewares/rateLimit.js'
import { handleReservation } from '../services/reservation.js'
import type { Env, FetchLike } from '../types.js'

export function reservationRouter(env: Env = process.env, fetchImpl: FetchLike = fetch, limit = { max: 5, windowMs: 600_000 }) {
  const router = Router()
  router.post('/', rateLimit(limit), async (req, res) => {
    const out = await handleReservation(req.body, env, fetchImpl)
    res.status(out.status).set('Cache-Control', 'no-store').json(out.body)
  })
  return router
}
