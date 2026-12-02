// Tests de la réservation : les 11 tests du site actuel + tests de la route Express.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import type { AddressInfo } from 'node:net'
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createApp } from '../src/app.js'
import { handleReservation } from '../src/services/reservation.js'
import { buildConfirmation, buildEmail } from '../src/services/email.js'
import { validate } from '../src/utils/validation.js'
import { frDateLong } from '../src/utils/format.js'
import type { FetchLike, Reservation } from '../src/types.js'

const tomorrow = new Date(Date.now() + 86400e3).toISOString().slice(0, 10)
const ok = { nom: 'Jean Test', tel: '+242 06 000 0000', email: 'jean@example.com', date: tomorrow, heure: '20:00', personnes: '2', espace: 'Salon privé 1', message: 'Anniversaire' }
const mail = { RESEND_API_KEY: 're_x', MAIL_TO: 'miyu@example.com' }
const wa = { WHATSAPP_TOKEN: 't', WHATSAPP_PHONE_NUMBER_ID: '123', WHATSAPP_TO: '+243 829 793 378' }

// Faux fetch : enregistre les appels (URL + corps JSON) et répond avec le statut voulu.
type Calls = [string, any][]
const mockFetch = (statusFor: (url: string) => number = () => 200) => {
  const calls: Calls = []
  const f = (async (url, init) => {
    calls.push([url, JSON.parse(init.body)])
    return new Response('{}', { status: statusFor(url) })
  }) as FetchLike & { calls: Calls }
  f.calls = calls
  return f
}
const resaOf = (body: object) => {
  const v = validate(body as Record<string, unknown>)
  assert.ok(v.resa, v.error)
  return v.resa as Reservation
}

// ---------- Logique (reprise des 11 tests du site actuel) ----------

test("envoie l'e-mail via Resend avec réponse au client", async () => {
  const f = mockFetch()
  const r = await handleReservation(ok, mail, f)
  assert.equal(r.status, 200)
  assert.equal(f.calls.length, 2) // MIYU + confirmation au client
  const [url, payload] = f.calls[0]
  assert.equal(url, 'https://api.resend.com/emails')
  assert.deepEqual(payload.to, ['miyu@example.com'])
  assert.equal(payload.reply_to, 'jean@example.com')
  assert.match(payload.from, /onboarding@resend\.dev/)
  assert.match(payload.subject, /Jean Test/)
  assert.match(payload.text, /Anniversaire/)
})

test("échappe le HTML dans l'e-mail", () => {
  const e = buildEmail(resaOf({ ...ok, nom: '<b>X</b>' }), { from: 'a', to: ['b'] })
  assert.ok(!e.html.includes('<b>X</b>'))
  assert.ok(e.html.includes('&lt;b&gt;X&lt;/b&gt;'))
})

test('date en toutes lettres', () => assert.equal(frDateLong('2026-11-07'), 'samedi 7 novembre 2026'))

test('e-mail et WhatsApp ensemble ; succès si un canal passe', async () => {
  const f = mockFetch((url) => (url.includes('graph.facebook') ? 400 : 200))
  const r = await handleReservation(ok, { ...mail, ...wa }, f)
  assert.equal(r.status, 200)
  assert.equal(f.calls.length, 3) // e-mail MIYU, WhatsApp, confirmation
})

test('WhatsApp : texte au bon numéro, ou modèle', async () => {
  let f = mockFetch()
  await handleReservation(ok, wa, f)
  assert.equal(f.calls[0][1].to, '243829793378')
  f = mockFetch()
  await handleReservation(ok, { ...wa, WHATSAPP_TEMPLATE: 'nouvelle_reservation' }, f)
  assert.equal(f.calls[0][1].template.components[0].parameters.length, 6)
})

test('refuse les données invalides', () => {
  assert.ok(validate({ ...ok, nom: '' }).error)
  assert.ok(validate({ ...ok, tel: '123' }).error)
  assert.ok(validate({ ...ok, email: 'pas-un-mail' }).error)
  assert.ok(validate({ ...ok, date: '2020-01-01' }).error)
  assert.ok(validate({ ...ok, espace: 'Cave' }).error)
  assert.ok(validate({ ...ok, email: '' }).error)
  assert.ok(validate({ ...ok, espace: 'Rooftop' }).error)
  assert.ok(validate({ ...ok, espace: 'Salon privé' }).error)
  assert.ok(validate({ ...ok, espace: 'Salon privé 2' }).resa)
  assert.ok(validate({ ...ok, espace: 'Rooftop Lounge Club' }).resa)
  assert.ok(validate({ ...ok, espace: 'Table restaurant' }).resa)
  assert.ok(validate({ ...ok, personnes: '20+' }).resa)
})

test('ignore les robots (champ piège)', async () => {
  const f = mockFetch()
  const r = await handleReservation({ ...ok, site: 'x' }, mail, f)
  assert.equal(r.status, 200)
  assert.equal(f.calls.length, 0)
})

test('aucun canal configuré → 503 ; tous en échec → 502', async () => {
  assert.equal((await handleReservation(ok, {}, mockFetch())).status, 503)
  assert.equal((await handleReservation(ok, mail, mockFetch(() => 500))).status, 502)
})

test('confirmation au client, en français et en anglais', async () => {
  const f = mockFetch()
  await handleReservation(ok, { ...mail, MAIL_FROM: 'MIYU Réservations <reservations@miyurestaurant.com>' }, f)
  const c = f.calls[1][1]
  assert.deepEqual(c.to, ['jean@example.com'])
  assert.equal(c.reply_to, 'miyu@example.com')
  assert.match(c.subject, /nous avons bien reçu/)
  assert.match(c.text, /Bonjour Jean/)
  const en = buildConfirmation(resaOf({ ...ok, lang: 'en' }), { from: 'x', replyTo: 'y' })
  assert.match(en.subject, /we have received/)
  assert.match(en.text, /Private lounge 1/)
  assert.match(en.text, /2 guests/)
})

test("pas de confirmation si MIYU n'a pas été prévenu", async () => {
  const f = mockFetch(() => 500)
  const r = await handleReservation(ok, mail, f)
  assert.equal(r.status, 502)
  assert.equal(f.calls.length, 1)
})

test('erreurs en anglais sur la version anglaise', async () => {
  const r = await handleReservation({ ...ok, nom: '', lang: 'en' }, mail, mockFetch())
  assert.equal(r.body.error, 'Please enter your name.')
})

// ---------- Route Express (vraies requêtes HTTP sur un port libre) ----------

async function withServer(opts: Parameters<typeof createApp>[0], run: (base: string) => Promise<void>) {
  const server = createApp(opts).listen(0, '127.0.0.1') // IPv4 explicite : sur certaines machines (build Hostinger), « 0 » n'écoute qu'en IPv6
  await new Promise((r) => server.once('listening', r))
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
  try {
    await run(base)
  } finally {
    server.close()
  }
}
// Les tests de l'API n'ont pas besoin du site construit.
const post = (base: string, body: unknown, raw?: string) =>
  fetch(`${base}/api/reservation`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: raw ?? JSON.stringify(body) })

test('route : /healthz, réservation acceptée, refusée, méthode et JSON invalides', async () => {
  const f = mockFetch()
  await withServer({ env: mail, fetchImpl: f, siteDir: false }, async (base) => {
    assert.deepEqual(await (await fetch(`${base}/healthz`)).json(), { ok: true })

    const okRes = await post(base, ok)
    assert.equal(okRes.status, 200)
    assert.deepEqual(await okRes.json(), { ok: true })
    assert.equal(okRes.headers.get('cache-control'), 'no-store')
    assert.equal(f.calls.length, 2)

    const bad = await post(base, { ...ok, nom: '' })
    assert.equal(bad.status, 422)
    assert.equal((await bad.json()).error, "Merci d'indiquer votre nom.")

    assert.equal((await fetch(`${base}/api/reservation`)).status, 405)
    assert.equal((await post(base, null, '{pas du json')).status, 400)
    assert.equal((await post(base, { ...ok, message: 'x'.repeat(20_000) })).status, 413)
  })
})

test('route : limite de demandes par IP (429)', async () => {
  await withServer({ env: mail, fetchImpl: mockFetch(), limit: { max: 2, windowMs: 60_000 }, siteDir: false }, async (base) => {
    assert.equal((await post(base, ok)).status, 200)
    assert.equal((await post(base, ok)).status, 200)
    const third = await post(base, { ...ok, lang: 'en' })
    assert.equal(third.status, 429)
    assert.match((await third.json()).error, /Too many requests/)
  })
})

// ---------- Site construit (faux dossier client/dist) ----------

test('site : pages pré-rendues, fichiers, anciennes adresses, adresses inconnues', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'miyu-site-'))
  const page = (rel: string, title: string) => {
    mkdirSync(join(dir, rel, '..'), { recursive: true })
    writeFileSync(join(dir, rel), `<!doctype html><title>${title}</title>`)
  }
  page('index.html', 'Accueil')
  page('menu.html', 'La carte')
  page('menu/index.html', 'La carte')
  page('en/index.html', 'Home')
  page('lounge.html', 'Lounge')
  page('galerie/index.html', 'Galerie')
  mkdirSync(join(dir, 'images'), { recursive: true })
  writeFileSync(join(dir, 'images', 'maki.webp'), 'img')
  mkdirSync(join(dir, 'assets'), { recursive: true })
  writeFileSync(join(dir, 'assets', 'index-abc.js'), 'js')

  await withServer({ env: mail, fetchImpl: mockFetch(), siteDir: dir }, async (base) => {
    const get = (p: string) => fetch(base + p, { redirect: 'manual' })
    const title = async (p: string) => (await (await get(p)).text()).match(/<title>(.*)<\/title>/)?.[1]

    assert.equal(await title('/'), 'Accueil')
    assert.equal(await title('/menu'), 'La carte') // sans « / » final
    assert.equal(await title('/menu/'), 'La carte')
    assert.equal(await title('/en/'), 'Home')
    assert.equal((await get('/images/maki.webp')).status, 200)
    assert.match((await get('/assets/index-abc.js')).headers.get('cache-control') ?? '', /immutable/)
    assert.equal((await get('/lounge')).headers.get('x-robots-tag'), 'noindex, nofollow')

    // Anciennes adresses → nouvelles
    assert.equal((await get('/assets/maki.webp')).headers.get('location'), '/images/maki.webp')
    assert.equal((await get('/assets/apercu-lien.jpg')).headers.get('location'), '/icons/og-image.jpg')
    assert.equal((await get('/favicon.ico')).headers.get('location'), '/icons/favicon-32.png')
    assert.equal((await get('/en')).headers.get('location'), '/en/')
    assert.equal((await get('/galerie')).headers.get('location'), '/galerie/')
    assert.equal(await title('/galerie/'), 'Galerie')

    // Adresse inconnue → accueil dans la bonne langue ; /api inconnue → JSON 404 ; l'API marche toujours
    assert.equal((await get('/nimporte-quoi')).headers.get('location'), '/')
    assert.equal((await get('/en/nimporte-quoi')).headers.get('location'), '/en/')
    assert.equal((await get('/api/inconnue')).status, 404)
    assert.equal((await post(base, ok)).status, 200)
    assert.equal((await get('/healthz')).status, 200)
  })
})
