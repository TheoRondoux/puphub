# PupHub

Suivi de l'apprentissage d'un chiot. Ce dépôt contient le front ; le back Java pourra aller dans `backend/`.

React + TypeScript (Vite), TanStack Query, Tailwind CSS v4, Tabler Icons, Playwright.

## Démarrer

```bash
npm install
npm run dev
```

Par défaut l'API est **simulée dans le navigateur** (MSW, `src/mocks/`) : les données
repartent de zéro à chaque rechargement. Pour appeler le back Java sur
`http://localhost:8080`, créer `.env.local` avec `VITE_API_MOCK=false`.

Le build de production (`npm run build`) n'utilise jamais le mock : il attend une API
sous `/api`.

## Organisation

```
src/
  layouts/             coque de l'application et mises en page (PageLayout, SplitLayout)
  pages/<page>/        la page et, dans components/, ce qui n'appartient qu'à elle
  shared/components/
    ui/                design system (Button, Card, Modal, Field…)
    forms/             formulaires utilisés par plusieurs pages et les modales
    sections/          blocs utilisés par plusieurs pages
  shared/              helpers, actions rapides
  api/                 appels TanStack Query et types
  mocks/               API simulée
preview/               point d'entrée de l'aperçu publié dans l'artéfact
```

L'alias `@/` désigne `src/`.

## Tests

```bash
npx playwright install chromium
```

```bash
npm run test:e2e
```

Si Chromium est déjà installé ailleurs : `PLAYWRIGHT_CHROMIUM_PATH=/chemin/vers/chromium`.

## Contrat d'API attendu du back

Proposition dérivée de la maquette ; les types sont dans `src/api/types.ts`.
Dates en `AAAA-MM-JJ`, heures en `HH:mm`.

| Méthode | Route | Corps | Réponse |
| --- | --- | --- | --- |
| GET, PUT | `/api/puppy` | `Puppy` | `Puppy` |
| GET | `/api/dashboard?date=` | | `Dashboard` |
| GET | `/api/needs?date=` | | `Need[]` (ordre chronologique) |
| POST | `/api/needs` | `NewNeed` | `Need` |
| GET | `/api/walks` | | `Walk[]` (plus récente d'abord) |
| POST | `/api/walks` | `NewWalk` | `Walk` |
| GET | `/api/exercises?date=` | | `Exercise[]` |
| POST | `/api/exercises` | `NewExercise` | `ExerciseResult` |
| GET | `/api/day-steps?date=` | | `DayStep[]` (par heure prévue) |
| POST | `/api/day-steps` | `NewDayStep` | `DayStep` |
| PUT, DELETE | `/api/day-steps/{id}` | `DayStep` (PUT) | `DayStep` / 204 |
| GET, PUT | `/api/reminders` | `ReminderSettings` | `ReminderSettings` |
| GET | `/api/goals` | | `Goals` |
| POST | `/api/goals/commands` | `{ name }` | `Goals` |
| POST | `/api/goals/solitude-tiers` | `{ minutes }` | `Goals` |
| GET | `/api/achievements` | | `Achievement[]` |
| GET, POST | `/api/checklist` | `{ label }` (POST) | `ChecklistItem[]` / `ChecklistItem` |
| PATCH | `/api/checklist/{id}` | `{ done }` | `ChecklistItem` |

La photo du chiot est envoyée en data URL dans `Puppy.photoUrl` (à remplacer par un
vrai envoi de fichier quand le back existera).

## Aperçu partageable

`npm run build:artifact` produit `dist-preview/index.html`, une page autonome (API
simulée) publiée dans **un seul** artéfact claude.ai, mis à jour à chaque modification.
Ajouter une entrée dans `preview/changelog.ts` avant de republier.
