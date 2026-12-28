import { expect, mockApi, test } from './fixtures';

const commands = ['Assis', 'Couché'].map((name, index) => ({ id: index + 1, name, recentSuccesses: 0, recentAttempts: 0 }));
const session = { success: true, occurredAt: '2026-12-27T10:00:00', note: null };

test.beforeEach(async ({ page }) => {
  await mockApi(page, {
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

test('opens every page form in a dialog', async ({ page }) => {
  const forms = [
    { path: '/needs', button: 'Ajouter un besoin', dialog: 'Nouveau besoin' },
    { path: '/walks', button: 'Nouvelle balade', dialog: 'Nouvelle balade' },
    { path: '/obedience', button: 'Nouvel exercice', dialog: 'Nouvel exercice' },
    { path: '/day', button: 'Ajouter une étape', dialog: 'Nouvelle étape' },
    { path: '/profile', button: 'Modifier le profil', dialog: 'Modifier le profil' },
  ];
  for (const { path, button, dialog } of forms) {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('form')).toHaveCount(0);
    await page.getByRole('button', { name: button }).click();
    await expect(page.getByRole('dialog', { name: dialog }).locator('form')).toBeVisible();
  }
});

test('keeps the time spent alone out of the obedience page', async ({ page }) => {
  await page.goto('/obedience');
  await expect(page.getByRole('region', { name: 'Ce jour' }).getByText('Assis · réussi')).toBeVisible();
  await expect(page.getByText(/seul/i)).toHaveCount(0);

  await page.getByRole('button', { name: 'Nouvel exercice' }).click();
  const dialog = page.getByRole('dialog', { name: 'Nouvel exercice' });
  await expect(dialog.getByRole('button', { name: 'Couché' })).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Seul' })).toHaveCount(0);
});
