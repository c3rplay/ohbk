# C3RPLAY · OHBK — Écoute privée

Page d’écoute mobile-first pour les inédits OHBK, destinée à être partagée en lien direct.

Site public : [https://c3rplay.github.io/ohbk/](https://c3rplay.github.io/ohbk/)

Page privée (DM) : [https://c3rplay.github.io/ohbk/prive/](https://c3rplay.github.io/ohbk/prive/) — uniquement `S.S.O` et `HOUSE PARTY`.

Page dédiée HOUSE PARTY : [https://c3rplay.github.io/ohbk/house-party/](https://c3rplay.github.io/ohbk/house-party/) — uniquement `HOUSE PARTY`.

GitHub Pages sert le dossier `docs/` depuis la branche `main`.

## Titres

Les listes vivent dans `src/tracks.js`.

### Exclus

- OHBK - S.S.O (3:05) — Janvier

### Privé (`/prive/`)

Pas de dates de sortie, pas d’Archives.

- OHBK - S.S.O (3:05)
- OHBK - HOUSE PARTY (prod. recklessboise) (3:00)

### HOUSE PARTY (`/house-party/`)

Même expérience que `/prive/`, uniquement ce titre.

- OHBK - HOUSE PARTY (prod. recklessboise) (3:00)

### Archives

Sons qui ne sortiront pas.

- OHBK - TROP FUCKED UP (prod. YouTube) (2:12) — WAV, téléchargement direct

Ajouter un objet dans `ARCHIVE_TRACKS` (même forme que `EXCLUS_TRACKS`) et déposer le fichier audio dans `public/audio/`. Tant que la liste est vide, la section affiche « Bientôt disponible ».

## Lancer en local

```bash
npm install
npm run build
npm start
```

Le serveur écoute sur `http://127.0.0.1:4173/ohbk/` et sert les fichiers audio avec les requêtes HTTP Range (`200` / `206`).

## Scripts

- `npm run dev` — serveur Vite (`http://127.0.0.1:5173/ohbk/`)
- `npm run build` — build de production dans `docs/` (`index.html`, `prive/index.html` et `house-party/index.html`)
- `npm start` — serveur Node de production
