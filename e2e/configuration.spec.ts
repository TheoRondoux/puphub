import { EMPTY_DASHBOARD, expect, mockApi, PUPPY, test } from './fixtures';

test('saves the puppy profile', async ({ page }) => {
  let puppy = PUPPY;
  await mockApi(page, {
    'GET /puppies': () => puppy,
    'PUT ': (input) => (puppy = { ...puppy, ...input }),
  });
  await page.goto('/profile');
  await expect(page.getByText('Âge actuel : 4 mois et 13 jours')).toBeVisible();

  const profile = page.getByRole('region', { name: 'Profil' });
  await profile.getByLabel('Nom du chien').fill('Rex');
  await profile.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page.getByText('Profil enregistré.')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1, name: 'À propos de Rex' })).toBeVisible();
});

test('configures reminders and goals', async ({ page }) => {
  let reminders = {
    walkTimes: ['08:00'],
    mealTimes: ['07:30'],
    walkReminderEnabled: true,
    walkReminderMinutesBefore: 10,
    mealReminderEnabled: true,
    solitudeReminderEnabled: true,
    solitudeTime: '16:00',
    quietHoursEnabled: false,
    quietStart: '22:00',
    quietEnd: '07:00',
  };
  const commands = [{ id: 1, name: 'Assis', recentSuccesses: 0, recentAttempts: 0 }];
  await mockApi(page, {
    'GET reminder-settings': () => reminders,
    'PUT reminder-settings': (settings) => (reminders = settings),
    'GET commands': () => commands,
    'POST commands': ({ name }) => commands[commands.push({ id: 2, name, recentSuccesses: 0, recentAttempts: 0 }) - 1],
  });

  await page.goto('/reminders');
  const quietMode = page.getByRole('switch', { name: 'Silence la nuit' });
  await expect(quietMode).not.toBeChecked();
  await quietMode.click();
  await expect(quietMode).toBeChecked();

  await page.goto('/goals');
  await page.getByRole('button', { name: 'Ajouter une commande' }).click();
  const dialog = page.getByRole('dialog', { name: 'Nouvelle commande' });
  await dialog.getByLabel('Nom de la commande').fill('Donne la patte');
  await dialog.getByRole('button', { name: 'Ajouter' }).click();
  await expect(page.getByText('Donne la patte')).toBeVisible();
});

test('edits reminders', async ({ page }) => {
  let reminders = {
    walkTimes: ['08:00', '12:00'],
    mealTimes: ['07:30'],
    walkReminderEnabled: true,
    walkReminderMinutesBefore: 10,
    mealReminderEnabled: true,
    solitudeReminderEnabled: true,
    solitudeTime: '16:00',
    quietHoursEnabled: true,
    quietStart: '22:00',
    quietEnd: '07:00',
  };
  await mockApi(page, {
    'GET reminder-settings': () => reminders,
    'PUT reminder-settings': (settings) => (reminders = settings),
  });
  await page.goto('/reminders');

  await page.getByRole('button', { name: 'Modifier la sortie de 08:00' }).click();
  let dialog = page.getByRole('dialog', { name: 'Modifier la sortie' });
  await dialog.getByLabel('Heure de sortie').fill('13:15');
  await dialog.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page.getByRole('button', { name: 'Modifier la sortie de 13:15' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Modifier la sortie de 08:00' })).toBeHidden();

  await page.getByRole('button', { name: 'Modifier : Repas' }).click();
  const meals = page.getByRole('dialog', { name: 'Repas', exact: true });
  await meals.getByRole('button', { name: 'Modifier le repas de 07:30' }).click();
  dialog = page.getByRole('dialog', { name: 'Modifier le repas' });
  await dialog.getByRole('button', { name: 'Supprimer' }).click();
  await expect(meals.getByRole('button', { name: 'Modifier le repas de 07:30' })).toBeHidden();
  await expect(meals.getByRole('dialog')).toHaveCount(0);
  await meals.getByRole('button', { name: 'Fermer' }).click();

  await page.getByRole('button', { name: 'Modifier : Silence la nuit' }).click();
  dialog = page.getByRole('dialog', { name: 'Silence la nuit' });
  await dialog.getByLabel('Début').fill('23:00');
  await dialog.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page.getByText('De 23:00 à 07:00')).toBeVisible();

  await page.getByRole('button', { name: 'Modifier : Rappels de sortie' }).click();
  dialog = page.getByRole('dialog', { name: 'Rappels de sortie' });
  await dialog.getByLabel('Minutes avant la sortie').fill('15');
  await dialog.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page.getByText('15 min avant chaque sortie')).toBeVisible();
});

test('adds and ticks checklist items', async ({ page }) => {
  const items = [{ id: 1, label: 'Collier', checked: false, category: 'EQUIPMENT' }];
  await mockApi(page, {
    'GET checklist': () => items,
    'POST checklist': (input) => items[items.push({ ...items[0], ...input, id: 2 }) - 1],
    'PUT checklist/2': (input) => Object.assign(items[1], input),
  });
  await page.goto('/checklist');

  const equipment = page.getByRole('region', { name: 'Équipement' });
  const preparation = page.getByRole('region', { name: 'Préparation' });
  await expect(equipment.getByRole('checkbox', { name: 'Collier' })).toBeVisible();

  await preparation.getByRole('button', { name: 'Ajouter dans Préparation' }).click();
  const dialog = page.getByRole('dialog', { name: 'Nouvelle étape' });
  await dialog.getByLabel('Intitulé').fill('Choisir un vétérinaire');
  await dialog.getByRole('button', { name: 'Ajouter' }).click();

  const item = preparation.getByRole('checkbox', { name: 'Choisir un vétérinaire' });
  await item.click();
  await expect(item).toBeChecked();
});

test('asks for the puppy when the account has none', async ({ page }) => {
  let puppy: typeof PUPPY | null = null;
  const tracked: { id: number; name: string; recentSuccesses: number; recentAttempts: number }[] = [];
  await mockApi(page, {
    'GET /puppies': () => puppy ?? undefined,
    'POST /puppies': (input) => (puppy = { ...PUPPY, ...input }),
    'GET dashboard': () => ({ ...EMPTY_DASHBOARD, puppy }),
    'GET reminder-settings': {
      walkTimes: ['08:00'],
      mealTimes: ['07:30'],
      walkReminderEnabled: true,
      walkReminderMinutesBefore: 10,
      mealReminderEnabled: true,
      solitudeReminderEnabled: true,
      solitudeTime: '16:00',
      quietHoursEnabled: false,
      quietStart: '22:00',
      quietEnd: '07:00',
    },
    'GET commands': () => tracked,
    'POST commands': ({ name }) => tracked[tracked.push({ id: 1, name, recentSuccesses: 0, recentAttempts: 0 }) - 1],
  });
  // Registered last, so it takes over until the puppy exists.
  await page.route('**/api/v1/puppies', (route) =>
    route.request().method() === 'GET' && !puppy
      ? route.fulfill({ status: 404, json: { detail: 'Puppy not found' } })
      : route.fallback(),
  );
  await page.goto('/');
  await page.getByRole('button', { name: 'Commencer' }).click();

  await page.getByLabel('Nom du chien').fill('Nala');
  await page.getByLabel('Date de naissance').fill('2026-10-01');
  await page.getByRole('button', { name: 'Continuer' }).click();

  await expect(page.getByRole('heading', { level: 1, name: 'Ses horaires' })).toBeVisible();
  await page.getByRole('button', { name: 'Continuer' }).click();
  await expect(page.getByRole('heading', { level: 1, name: "Ce qu'il va apprendre" })).toBeVisible();
  await page.getByRole('button', { name: 'Assis' }).click();
  await expect(page.getByRole('button', { name: 'Assis' })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Continuer' }).click();
  await page.getByRole('button', { name: 'Ouvrir le carnet' }).click();

  await expect(page.getByRole('heading', { level: 1, name: /Nala/ })).toBeVisible();
});

test('changes the cleanliness goals from the goals page', async ({ page }) => {
  let goals = { nightStreakGoal: 7, dayStreakGoal: 7 };
  await mockApi(page, { 'GET goals': () => goals, 'PUT goals': (input) => (goals = input) });
  await page.goto('/goals');
  const section = page.getByRole('region', { name: 'Objectifs de propreté' });
  await section.getByRole('button', { name: "Modifier l'objectif : Propre la nuit" }).click();

  const dialog = page.getByRole('dialog', { name: 'Objectifs de propreté' });
  await dialog.getByLabel("Nuits d'affilée sans accident").fill('10');
  await dialog.getByRole('button', { name: 'Enregistrer' }).click();

  await expect(dialog).toBeHidden();
  await expect(section.getByText('10 nuits de suite sans accident')).toBeVisible();
});

test('erases the puppy after a confirmation', async ({ page }) => {
  let deleted = false;
  await mockApi(page, { 'DELETE ': () => void (deleted = true) });
  await page.route('**/api/v1/puppies', (route) =>
    deleted ? route.fulfill({ status: 404, json: { detail: 'Puppy not found' } }) : route.fallback(),
  );
  await page.goto('/profile');
  await page.getByRole('button', { name: 'Supprimer le profil de Milo' }).click();
  expect(deleted).toBe(false);

  await page.getByRole('dialog', { name: 'Supprimer Milo ?' }).getByRole('button', { name: 'Supprimer définitivement' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Bienvenue sur PupHub' })).toBeVisible();
});
