import express from 'express'

// API MIYU : /healthz et /api/reservation ; en production, sert aussi le site construit (client/dist).
// Complété aux étapes 1, 2 et 11.
const app = express()
const PORT = Number(process.env.PORT) || 10000

app.get('/healthz', (_req, res) => {
  res.json({ ok: true })
})

app.listen(PORT, () => console.log(`MIYU API sur le port ${PORT}`))
