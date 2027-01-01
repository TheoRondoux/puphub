<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/logo-sombre.svg">
    <img src="docs/logo-clair.svg" alt="PupHub" width="360">
  </picture>
</h1>

<p align="center">
  <strong>Le carnet de ton chiot, de son arrivée à ses premiers exploits.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.1.0-B45309" alt="Version 1.1.0">
  <img src="https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=white" alt="React 19.3">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-AGPL%20v3-2B1A08" alt="Licence AGPL v3"></a>
  <img src="https://img.shields.io/badge/auto--h%C3%A9berg%C3%A9-Docker-F5C26B" alt="Auto-hébergé avec Docker">
</p>

<p align="center">
  <a href="#-ce-que-fait-puphub">Fonctionnalités</a> ·
  <a href="#-installer-sur-son-serveur">Installer</a> ·
  <a href="#-développer">Développer</a> ·
  <a href="#le-back--puphub-back">Le back</a>
</p>

<table>
  <tr>
    <td width="33%"><img src="docs/captures/accueil.jpg" alt="La journée de Milo sur la page d'accueil"></td>
    <td width="33%"><img src="docs/captures/besoins.jpg" alt="Les besoins du jour"></td>
    <td width="33%"><img src="docs/captures/tampons.jpg" alt="La page des tampons et le trophée final à débloquer"></td>
  </tr>
  <tr>
    <td align="center"><b>La journée</b></td>
    <td align="center"><b>Les besoins</b></td>
    <td align="center"><b>Les tampons</b></td>
  </tr>
</table>

PupHub est une application web auto-hébergée qui suit l'apprentissage d'un chiot : la
propreté, les balades, l'obéissance et la solitude. On y note ce qui se passe au fil de la
journée, seul ou à plusieurs, et les progrès se transforment en tampons. Elle est pensée pour
le téléphone, fonctionne aussi sur ordinateur, et son interface est en français.

Ce dépôt contient le front ; l'API est dans un second dépôt,
[puphub-back](#le-back--puphub-back).

## 🐾 Ce que fait PupHub

| | Partie | Contenu |
| :---: | --- | --- |
| 🌱 | **Démarrage** | Le profil du chiot, ses horaires, ce qu'il va apprendre et ce qu'il faut préparer |
| 📓 | **Aujourd'hui** | Le fil de la journée, les chiffres clés, les derniers besoins et la dernière balade |
| 🗓️ | **Ma journée** | Les étapes du jour (repas, sorties, séance de solitude), à cocher et à modifier |
| ➕ | **Saisie rapide** | Un besoin (dehors ou accident), une balade ou un exercice |
| 📈 | **Historiques** | Besoins, balades et exercices depuis l'arrivée, avec filtres et calendrier |
| 🎓 | **Dressage** | Les commandes suivies et les paliers de solitude |
| 🎯 | **Objectifs** | Le nombre de nuits et de jours propres à atteindre |
| 🏅 | **Tampons** | Un tampon par objectif atteint, puis le trophée « Chiot parfait » |
| ✅ | **Avant l'arrivée** | La liste du matériel et des préparatifs |
| 🐶 | **Profil du chiot** | Nom, âge, photo et suppression du profil |
| 🔔 | **Rappels** | Notifications des sorties, repas et séances de solitude, au choix de chaque compte |
| 🤝 | **Partage** | Plusieurs comptes sur le même carnet |

### 🤝 Partager un carnet

1. Le propriétaire touche **Partager le profil** et transmet le code affiché.
2. L'autre personne choisit **On m'a partagé un chiot** sur la première page et le saisit.

Le code sert une seule fois, pendant 7 jours. Une personne invitée voit tout le carnet et peut y
noter. Seul le propriétaire invite, retire des personnes et supprime le profil.

### Limites de la 1.1.0

- Il faut une connexion : rien n'est saisi hors ligne.
- Un compte suit un seul chiot.
- Une personne invitée ne peut pas quitter le carnet depuis l'application ; le propriétaire
  peut la retirer.
- PupHub ne gère pas les comptes : il faut Authelia (ou un équivalent qui envoie l'en-tête
  `Remote-User`) devant l'application.

## Le back : puphub-back

[puphub-back](https://github.com/TheoRondoux/puphub-back) est l'API de PupHub. Elle
enregistre les données dans PostgreSQL, applique les règles (tampons, étapes de la journée,
partage) et vérifie l'accès à chaque carnet. Le front ne fonctionne pas sans elle.

Java 25, Spring Boot 4, Lombok, Flyway, PostgreSQL. Son
[README](https://github.com/TheoRondoux/puphub-back#readme) décrit les routes et les règles
métier.

Pour la lancer en développement, depuis son dépôt, avec Docker et Java 25 :

```bash
docker compose up -d db
```

```bash
SERVER_ADDRESS=127.0.0.1 APP_AUTH_USER_HEADER=Remote-User DB_USER=puphub DB_PASSWORD=puphub ./mvnw spring-boot:run
```

Elle écoute alors sur `http://127.0.0.1:8080`, l'adresse attendue par le front.

## 🚀 Installer sur son serveur

Il faut Docker, un reverse proxy en HTTPS et Authelia. Exemple de `docker-compose.yml`, avec
`https://puphub.example.com` à remplacer par ton adresse :

```yaml
services:
  db:
    image: postgres:16-alpine
    restart: unless-stopped
    environment:
      POSTGRES_DB: puphub
      POSTGRES_USER: puphub
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - db-data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U puphub -d puphub"]
      interval: 5s
      retries: 10

  puphub-back:
    image: ghcr.io/theorondoux/puphub-back:latest
    restart: unless-stopped
    depends_on:
      db:
        condition: service_healthy
    environment:
      DB_URL: jdbc:postgresql://db:5432/puphub
      DB_USER: puphub
      DB_PASSWORD: ${DB_PASSWORD}
      APP_AUTH_USER_HEADER: Remote-User
      APP_CORS_ORIGINS: https://puphub.example.com
      APP_TIME_ZONE: Europe/Paris
      # Vides : notifications désactivées (voir « Notifications »).
      VAPID_PUBLIC_KEY: ${VAPID_PUBLIC_KEY:-}
      VAPID_PRIVATE_KEY: ${VAPID_PRIVATE_KEY:-}
      VAPID_SUBJECT: ${VAPID_SUBJECT:-}

  puphub:
    image: ghcr.io/theorondoux/puphub:1.1
    restart: unless-stopped
    depends_on:
      - puphub-back
    ports:
      # Pour le reverse proxy seulement.
      - "127.0.0.1:3000:80"

volumes:
  db-data:
```

Définir `DB_PASSWORD` dans un fichier `.env` à côté, puis :

```bash
docker compose up -d
```

L'application fait confiance à l'en-tête `Remote-User` : seul le reverse proxy qui
authentifie doit pouvoir joindre ces conteneurs, et il doit écraser tout `Remote-User`
envoyé par le navigateur.

L'image du front sert l'application sur le port 80 et relaie `/api` vers le back :

| Variable | Rôle | Défaut |
| --- | --- | --- |
| `API_URL` | Adresse du back, sans chemin | `http://puphub-back:8080` |

## 🔔 Notifications

Les rappels arrivent en notifications Web Push. Il faut des clés VAPID sur le back (voir le
[README de puphub-back](https://github.com/TheoRondoux/puphub-back#readme)), puis activer
« Sur cet appareil » dans la page des rappels, sur chaque téléphone ou ordinateur.

- HTTPS est obligatoire (`localhost` est accepté en développement).
- Sur iPhone et iPad (iOS 16.4 ou plus), il faut d'abord ajouter l'application à l'écran
  d'accueil.
- Le service worker est `public/sw.js` ; il rédige le texte des notifications.

## 📱 Ajouter à l'écran d'accueil

L'application s'installe depuis Safari (iOS) ou Chrome (Android) : manifeste dans
`public/manifest.webmanifest`, icônes dans `public/icons/`, balises dans `index.html`.
L'installation demande HTTPS. Derrière Authelia, vérifier que l'icône s'affiche sur iOS ;
sinon, autoriser `/icons/` sans connexion.

## 🧰 Développer

React + TypeScript (Vite), TanStack Query, Tailwind CSS v4, Tabler Icons, Playwright.

```bash
npm install
```

```bash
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

## Publier une version

Publier une release GitHub (tag `v1.2.3`) construit l'image, la pousse sur
`ghcr.io/theorondoux/puphub` (`1.2.3`, `1.2` et `latest`), puis reporte la version dans
`package.json`.

## 📄 Licence

Copyright (C) 2026 Théo Rondoux

PupHub est distribué sous licence [GNU AGPL v3](LICENSE). Tu peux l'utiliser, le modifier et le
redistribuer ; une version modifiée, même seulement proposée en ligne, doit publier son code
source sous la même licence.
