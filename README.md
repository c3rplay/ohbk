# C3RPLAY · OHBK — Écoute privée

Page d’écoute mobile-first pour deux inédits OHBK, destinée à être partagée en lien direct.

Site public : [https://c3rplay.github.io/ohbk/](https://c3rplay.github.io/ohbk/)

GitHub Pages sert le dossier `docs/` depuis la branche `main`.

## Titres

- 01 · OHBK - S.S.O (2:24)
- 02 · OHBK - ZALÉA (3:05)

## Lancer en local

```bash
npm install
npm run build
npm start
```

Le serveur écoute sur `http://127.0.0.1:4173/ohbk/` et sert les MP3 avec les requêtes HTTP Range (`200` / `206`, `Content-Type: audio/mpeg`).

## Scripts

- `npm run dev` — serveur Vite (`http://127.0.0.1:5173/ohbk/`)
- `npm run build` — build de production dans `docs/`
- `npm start` — serveur Node de production
