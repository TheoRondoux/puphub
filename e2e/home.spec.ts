import type { Achievement } from '../src/api/achievement/types';
import { EMPTY_DASHBOARD, expect, mockApi, test } from './fixtures';

test('records a need from the home page', async ({ page }) => {
  let sent: unknown;
  await mockApi(page, { 'POST needs': (need) => (sent = { ...need, id: 1 }) });
  await page.goto('/');
  await page.getByRole('button', { name: 'Besoin', exact: true }).click();

  const dialog = page.getByRole('dialog', { name: 'Nouveau besoin' });
  await dialog.getByRole('button', { name: 'Caca' }).click();
  await dialog.getByLabel('Lieu').fill('Forêt');
  await dialog.getByRole('button', { name: 'Enregistrer' }).click();

  await expect(dialog).toBeHidden();
  expect(sent).toMatchObject({ type: 'POO', location: 'Forêt', outdoor: true, occurredAt: '2026-12-27T16:20' });
});

test('celebrates an achievement unlocked by an exercise', async ({ page }) => {
  const achievement: Achievement = {
    code: 'ALONE',
    category: 'SOLITUDE',
    status: 'UNLOCKED',
    progressPercent: 100,
    unlockedOn: '2026-12-27',
    targetMinutes: 60,
    commandId: null,
    commandName: null,
    requiredMinutes: null,
    acknowledged: false,
  };
  let unlocked: Achievement[] = [];
  await mockApi(page, {
    'GET commands': [{ id: 1, name: 'Assis', recentSuccesses: 0, recentAttempts: 0 }],
    'GET dashboard': () => ({ ...EMPTY_DASHBOARD, newAchievements: unlocked }),
    'POST exercises': (exercise) => {
      unlocked = [achievement];
      return { ...exercise, id: 1 };
    },
    'POST achievements/ALONE/acknowledge': () => {
      unlocked = [];
      return undefined;
    },
    'GET achievements': { achievements: [achievement], unlockedCount: 1, totalCount: 1 },
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Exercice', exact: true }).click();

  const dialog = page.getByRole('dialog', { name: 'Nouvel exercice' });
  await dialog.getByRole('button', { name: 'Seul' }).click();
  await dialog.getByLabel('Durée seul (minutes)').fill('60');
  await dialog.getByRole('button', { name: 'Valider' }).click();

  const celebration = page.getByRole('dialog', { name: 'Succès débloqué !' });
  await expect(celebration.getByText('Seul 1 h')).toBeVisible();
  await celebration.getByRole('link', { name: 'Voir mes succès' }).click();
  await expect(page.getByText('1 succès sur 1')).toBeVisible();
});
