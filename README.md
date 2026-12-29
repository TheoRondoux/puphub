# PupHub

Suivi de l'apprentissage d'un chiot. Ce dépôt contient le front ; le back Java est dans
[puphub-back](https://github.com/TheoRondoux/puphub-back).

React + TypeScript (Vite), TanStack Query, Tailwind CSS v4, Tabler Icons, Playwright.

## Démarrer

```bash
npm install
npm run dev
```

`npm run dev` appelle le back ([puphub-back](https://github.com/TheoRondoux/puphub-back)) sur
`http://127.0.0.1:8080` par le proxy de Vite. En local il n'y a pas Authelia : le proxy
envoie lui-même l'en-tête `Remote-User`. `DEV_REMOTE_USER` est obligatoire
(le serveur de développement s'arrête sinon). Variables, dans `.env` ou `.env.local` :

| Variable | Rôle |
| --- | --- |
| `API_URL` | Adresse du back |
| `DEV_REMOTE_USER` | Compte envoyé au back en développement |

En production (`npm run build`), l'application attend l'API sous `/api`, derrière le
reverse proxy qui authentifie.

## Déploiement

Publier une release GitHub (tag `v1.2.3`) construit l'image et la pousse sur
`ghcr.io/theorondoux/puphub` (`1.2.3`, `1.2` et `latest`), puis reporte la version dans
`package.json`.

L'image sert l'application sur le port 80 et relaie `/api` vers le back :

| Variable | Rôle | Défaut |
| --- | --- | --- |
| `API_URL` | Adresse du back, sans chemin | `http://puphub-back:8080` |

Elle transmet l'en-tête `Remote-User` tel quel : seul le reverse proxy qui authentifie
(Authelia) doit pouvoir joindre le conteneur.

## Organisation

```
src/
  routes.tsx           les routes : { path, element, children }
  layouts/             coque de l'application et mises en page (PageLayout, SplitLayout)
  pages/<page>/        la page et, dans components/, ce qui n'appartient qu'à elle
  shared/components/
    ui/                design system (Button, Modal, Field, LogLine…)
    forms/             formulaires utilisés par plusieurs pages et les modales
    sections/          blocs utilisés par plusieurs pages
  shared/snackbar/   messages affichés en bas de l'écran
  shared/              helpers, actions rapides
  api/<contrôleur>/    appels TanStack Query et types, un dossier par contrôleur du back
```

L'alias `@/` désigne `src/`.

## Écran d'accueil

L'application s'installe depuis Safari (iOS) ou Chrome (Android) : manifeste dans
`public/manifest.webmanifest`, icônes dans `public/icons/`, balises dans `index.html`.
L'installation demande HTTPS. Derrière Authelia, vérifier que l'icône s'affiche sur iOS ;
sinon, autoriser `/icons/` sans connexion.

## Tests

Les tests Playwright ne demandent pas de back : ils répondent eux-mêmes aux appels de l'API
(chaque fichier de `e2e/` déclare ses réponses).

```bash
npx playwright install chromium
```

```bash
npm run test:e2e
```

Si Chromium est déjà installé ailleurs : `PLAYWRIGHT_CHROMIUM_PATH=/chemin/vers/chromium`.

## API

Le contrat est celui de puphub-back (`/api/v1/puppies/...`, et `/api/v1/invitations/accept` pour
rejoindre un chiot). Les types de
`src/api/<contrôleur>/types.ts` reprennent ses DTO, les appels sont dans
le `queries.ts` voisin. `client.ts` et `hooks.ts` sont communs.
