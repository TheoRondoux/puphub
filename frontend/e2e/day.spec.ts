import { expect, test } from './fixtures';

test('edits, adds and removes steps of the day', async ({ page }) => {
  await page.goto('/day');
  await expect(page.getByText('2 étapes faites sur 8')).toBeVisible();

  await page.getByRole('button', { name: '12:00 Repas du midi, Partielle' }).click();
  await page.getByRole('button', { name: 'Faite', exact: true }).click();
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page.getByText('3 étapes faites sur 8')).toBeVisible();

  await page.getByRole('button', { name: 'Ajouter une étape' }).click();
  await page.getByLabel('Titre').fill('Brossage');
  await page.getByLabel('Heure prévue').fill('19:00');
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page.getByText('3 étapes faites sur 9')).toBeVisible();

  await page.getByRole('button', { name: '19:00 Brossage, À faire' }).click();
  await page.getByRole('button', { name: "Supprimer l'étape" }).click();
  await expect(page.getByText('3 étapes faites sur 8')).toBeVisible();
});
