import { expect, test } from './fixtures';

test('saves the puppy profile', async ({ page }) => {
  await page.goto('/profile');
  await expect(page.getByText('Âge actuel : 4 mois et 13 jours')).toBeVisible();

  await page.getByLabel('Nom du chien').fill('Rex');
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page.getByText('Profil enregistré.')).toBeVisible();
});

test('configures reminders and goals', async ({ page }) => {
  await page.goto('/reminders');
  const quietMode = page.getByRole('switch', { name: 'Silence la nuit' });
  await expect(quietMode).not.toBeChecked();
  await quietMode.click();
  await expect(quietMode).toBeChecked();

  await page.goto('/goals');
  await page.getByRole('button', { name: 'Ajouter' }).first().click();
  await page.getByLabel('Nouvelle commande').fill('Donne la patte');
  await page.getByRole('button', { name: 'OK' }).click();
  await expect(page.getByText('Donne la patte')).toBeVisible();
});

test('ticks and adds checklist items', async ({ page }) => {
  await page.goto('/checklist');
  const firstItem = page.getByRole('checkbox', { name: 'Élément 1 à compléter' });
  await firstItem.click();
  await expect(firstItem).toBeChecked();

  await page.getByRole('button', { name: 'Ajouter un élément' }).click();
  await page.getByLabel('Nouvel élément').fill('Panier');
  await page.getByRole('button', { name: 'OK' }).click();
  await expect(page.getByRole('checkbox', { name: 'Panier' })).toBeVisible();
});
