import { expect, test } from './fixtures';

test('records a need from the home page', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Besoin', exact: true }).click();

  const dialog = page.getByRole('dialog', { name: 'Nouveau besoin' });
  await dialog.getByRole('button', { name: 'Caca' }).click();
  await dialog.getByLabel('Lieu').fill('Forêt');
  await dialog.getByRole('button', { name: 'Enregistrer' }).click();

  await expect(dialog).toBeHidden();
});

test('unlocks an achievement after a long enough time alone', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Exercice', exact: true }).click();

  const dialog = page.getByRole('dialog', { name: 'Nouvel exercice' });
  await dialog.getByRole('button', { name: 'Seul' }).click();
  await dialog.getByLabel('Durée seul (minutes)').fill('60');
  await dialog.getByRole('button', { name: 'Valider' }).click();

  const celebration = page.getByRole('dialog', { name: 'Succès débloqué !' });
  await expect(celebration.getByText('Seul 1 h')).toBeVisible();
  await celebration.getByRole('link', { name: 'Voir mes succès' }).click();
  await expect(page.getByText('6 succès sur 11')).toBeVisible();
});
