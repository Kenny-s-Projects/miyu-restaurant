# MIYU — version React (en construction)

Site de **MIYU Restaurant & Lounge Bar** (Pointe-Noire) refait en **React + TypeScript + Tailwind** (front)
et **Node.js + Express + TypeScript** (API). Le site en ligne actuel reste celui de la racine du dépôt
tant que cette version n'est pas validée.

## Structure

```
react/
├── client/   front : Vite + React + TS + Tailwind + Motion (animations) + React Router, pré-rendu FR/EN
└── server/   API : Express + TS (POST /api/reservation, /healthz), sert aussi le site construit en production
```

## Commandes (à la racine de `react/`)

```bash
npm install      # installe client et server (workspaces)
npm run dev      # front (Vite) + API (Express) en développement
npm run build    # build du client + pré-rendu + compilation de l'API + tests
npm start        # production : node server/dist/index.js
```

## Étapes

1. Socle (Vite, React, TS, Tailwind, Express, /healthz)
2. API Express : réservation, e-mails Resend, WhatsApp (optionnel), anti-robots, limite, tests
3. Données `client/src/datas/` (menus, bouteilles, soirées, contact)
4. Traduction texte français → anglais (`client/src/i18n/en.json`)
5. Mise en page : Header, Footer, composants `ui/`
6. Page Accueil
7. Page Menu (HeroSection, TitleMenu, CardMenu, CTAMenu, CollectionProduct)
8. Pages Contact et Lounge (masquée)
9. ReservationModal (e-mail puis WhatsApp gérant)
10. Pré-rendu et SEO
11. Production (build, start, Hostinger)
12. Mise en ligne

Étapes 1 à 11 faites ; l'étape 12 (mise en ligne) se fait sur le go du webmaster.

## Production (Hostinger)

Une seule application Node : Express sert l'API **et** le site construit (`client/dist`, pages pré-rendues).

Réglages de l'application Node.js dans hPanel (site `miyurestaurant.com`) :

| Réglage | Valeur |
|---|---|
| Dossier racine | `react` (si on déploie le dépôt entier) ou `.` (si on déploie seulement le contenu de `react/`) |
| Version de Node | 22 (20 fonctionne aussi) |
| Commande de build | `npm run build` (build du site + pré-rendu + compilation de l'API). Les tests ne tournent pas au build : la machine de build Hostinger bloque les connexions locales des tests HTTP. Lancer `npm run check` (build + tests) avant de pousser. |
| Fichier d'entrée | `server/dist/index.js` |
| Dossier de sortie | `.` |

Variables d'environnement (hPanel › Node.js › Variables d'environnement), voir `server/.env.example` :
`MAIL_TO`, `MAIL_FROM`, `RESEND_API_KEY` (secret) ; facultatif : `WHATSAPP_TOKEN` (secret),
`WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_TO`, `GRAPH_API_VERSION`. `PORT` est fourni par Hostinger.

Ce que sert Express : `/api/reservation`, `/healthz`, les pages (`/`, `/menu`, `/contact`, `/lounge` et `/en/…`,
avec ou sans « / » final), `/images/`, `/icons/`, `/menus/*.pdf`, `/galerie/`, `sitemap.xml`, `robots.txt`.
Anciennes adresses redirigées : `/assets/<image>` → `/images/<image>` ou `/icons/…`, `/favicon.ico`, `/en` → `/en/`.
Adresse inconnue → accueil (dans la bonne langue).

Vérifier après une mise en ligne : `https://miyurestaurant.com/healthz`, l'accueil FR et EN, la fenêtre de réservation.
