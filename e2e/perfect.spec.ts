import type { Achievement } from '../src/api/achievement/types';
import { EMPTY_DASHBOARD, expect, mockApi, test } from './fixtures';

const unlocked: Achievement = {
  code: 'PERFECT_PUPPY',
  category: 'FINAL',
  status: 'UNLOCKED',
  progressPercent: 100,
  unlockedOn: '2026-12-27',
  targetMinutes: null,
  commandId: null,
  commandName: null,
  requiredMinutes: null,
  acknowledged: false,
};

test('celebrates the perfect puppy on the whole screen, once', async ({ page }) => {
  let acknowledged = false;
  await mockApi(page, {
    'GET dashboard': () => ({ ...EMPTY_DASHBOARD, newAchievements: acknowledged ? [] : [unlocked] }),
    'POST achievements/PERFECT_PUPPY/acknowledge': () => void (acknowledged = true),
  });
  await page.goto('/');

  const screen = page.getByRole('dialog', { name: 'Chiot parfait' });
  await expect(screen).toBeVisible();
  await screen.getByRole('button', { name: 'Retour au carnet' }).click();
  await expect(screen).toBeHidden();
  expect(acknowledged).toBe(true);
});
