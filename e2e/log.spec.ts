import { expect, mockApi, test } from './fixtures';

test('corrects and deletes a need', async ({ page }) => {
  let needs: any[] = [{ id: 3, type: 'PEE', occurredAt: '2026-12-27T10:15:00', outdoor: true, location: null, note: null }];
  let sent: unknown;
  await mockApi(page, {
    'GET needs': () => needs,
    'PUT needs/3': (input) => {
      sent = input;
      needs = [{ id: 3, ...input }];
      return needs[0];
    },
    'DELETE needs/3': () => {
      needs = [];
      return undefined;
    },
  });
  await page.goto('/needs/history');

  await page.getByRole('button', { name: /^Modifier : Pipi/ }).click();
  const dialog = page.getByRole('dialog', { name: 'Modifier le besoin' });
  await dialog.getByRole('button', { name: 'Caca' }).click();
  await dialog.getByLabel('Heure').fill('09:40');
  await dialog.getByLabel("C'était un accident à l'intérieur").check();
  await dialog.getByRole('button', { name: 'Enregistrer' }).click();

  await expect(dialog).toBeHidden();
  expect(sent).toEqual({ type: 'POO', occurredAt: '2026-12-27T09:40', outdoor: false, location: null, note: null });

  await page.getByRole('button', { name: /^Modifier : Caca, accident.*09:40/ }).click();
  await dialog.getByRole('button', { name: 'Supprimer' }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByText('Une page toute blanche')).toBeVisible();
});

test('corrects and deletes a walk', async ({ page }) => {
  let walks: any[] = [{ id: 5, startedAt: '2026-12-26T18:00:00', durationMinutes: 30, location: 'Parc', note: 'Calme' }];
  let sent: unknown;
  await mockApi(page, {
    'GET walks': () => walks,
    'PUT walks/5': (input) => {
      sent = input;
      walks = [{ id: 5, ...input }];
      return walks[0];
    },
    'DELETE walks/5': () => {
      walks = [];
      return undefined;
    },
  });
  await page.goto('/walks/history');

  await page.getByRole('button', { name: /^Modifier : Parc, 30 min/ }).click();
  const dialog = page.getByRole('dialog', { name: 'Modifier la balade' });
  await dialog.getByRole('button', { name: 'Augmenter la durée' }).click();
  await dialog.getByLabel('Lieu').fill('Forêt');
  await dialog.getByRole('button', { name: 'Enregistrer' }).click();

  await expect(dialog).toBeHidden();
  // The start is kept, not recomputed from the current time.
  expect(sent).toEqual({ startedAt: '2026-12-26T18:00', durationMinutes: 35, location: 'Forêt', note: 'Calme' });

  await page.getByRole('button', { name: /^Modifier : Forêt, 35 min/ }).click();
  await dialog.getByRole('button', { name: 'Supprimer' }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByText('Une page toute blanche')).toBeVisible();
});
