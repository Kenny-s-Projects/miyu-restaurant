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

Chaque fichier encore vide indique en commentaire l'étape qui le remplira.
