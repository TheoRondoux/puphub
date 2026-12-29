import { EMPTY_DASHBOARD, expect, mockApi, test } from './fixtures';

const commands = ['Assis', 'Couché'].map((name, index) => ({ id: index + 1, name, recentSuccesses: 0, recentAttempts: 0 }));
const session = { success: true, occurredAt: '2026-12-27T10:00:00', note: null };
const need = { id: 1, type: 'PEE', occurredAt: '2026-12-27T08:00:00', outdoor: true, location: null, note: null };

test.beforeEach(async ({ page }) => {
  await mockApi(page, {
    'GET dashboard': { ...EMPTY_DASHBOARD, latestNeeds: [need] },
    'GET commands': commands,
    'GET exercises': [
      { ...session, id: 1, commandId: 1, commandName: 'Assis', aloneMinutes: null },
      { ...session, id: 2, commandId: null, commandName: null, aloneMinutes: 30 },
    ],
  });
});

test('animates dialogs when they open and close', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => {
    document.addEventListener('animationstart', (event) => {
      document.body.dataset.animations = `${document.body.dataset.animations ?? ''} ${event.animationName}`;
    });
  });
  const dialog = page.getByRole('dialog', { name: 'Nouveau besoin' });

  await page.getByRole('button', { name: 'Besoin', exact: true }).click();
  await expect(page.locator('body')).toHaveAttribute('data-animations', /(sheet|pop)-in/);

  await dialog.getByRole('button', { name: 'Fermer' }).click();
  await expect(dialog).toBeHidden();
  await expect(page.locator('body')).toHaveAttribute('data-animations', /(sheet|pop)-out/);
});

test('closes dialogs at once when motion is reduced', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Besoin', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Nouveau besoin' });

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});

test('opens every page form in a dialog', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Large screens write some of them on the page');
  const forms = [
    { path: '/needs', button: 'Noter un besoin', exact: false, dialog: 'Nouveau besoin' },
    { path: '/walks', button: 'Noter la première balade', exact: true, dialog: 'Nouvelle balade' },
    { path: '/obedience', button: 'Noter un exercice', exact: true, dialog: 'Nouvel exercice' },
    { path: '/day', button: 'Ajouter une étape', exact: true, dialog: 'Nouvelle étape' },
  ];
  for (const { path, button, exact, dialog } of forms) {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('form')).toHaveCount(0);
    // The bottom bar has a button of the same name for needs.
    await page.getByRole('main').getByRole('button', { name: button, exact }).click();
    await expect(page.getByRole('dialog', { name: dialog }).locator('form')).toBeVisible();
  }
});

test('shows the time spent alone among the exercises', async ({ page }) => {
  await page.goto('/obedience/history');
  const today = page.getByRole('region', { name: "Aujourd'hui" });
  await expect(today.getByText('Assis, réussi')).toBeVisible();
  await expect(today.getByText('Seul 30 min, réussi')).toBeVisible();
  await expect(today.getByText('2 sur 2 réussis')).toBeVisible();

  await page.getByRole('button', { name: 'Seul', exact: true }).click();
  await expect(today.getByText('Assis, réussi')).toBeHidden();
});
