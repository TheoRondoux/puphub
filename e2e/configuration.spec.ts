import { expect, test } from './fixtures';

test('saves the puppy profile', async ({ page }) => {
  await page.goto('/profile');
  await expect(page.getByText('Âge actuel : 4 mois et 13 jours')).toBeVisible();

  await page.getByRole('button', { name: 'Modifier le profil' }).click();
  const dialog = page.getByRole('dialog', { name: 'Modifier le profil' });
  await dialog.getByLabel('Nom du chien').fill('Rex');
  await dialog.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByRole('region', { name: 'Profil' }).getByText('Rex')).toBeVisible();
});

test('configures reminders and goals', async ({ page }) => {
  await page.goto('/reminders');
  const quietMode = page.getByRole('switch', { name: 'Silence la nuit' });
  await expect(quietMode).not.toBeChecked();
  await quietMode.click();
  await expect(quietMode).toBeChecked();

  await page.goto('/goals');
  await page.getByRole('button', { name: 'Ajouter' }).first().click();
  const commandDialog = page.getByRole('dialog', { name: 'Nouvelle commande' });
  await commandDialog.getByLabel('Nom de la commande').fill('Donne la patte');
  await commandDialog.getByRole('button', { name: 'Ajouter' }).click();
  await expect(page.getByText('Donne la patte')).toBeVisible();
});

test('ticks and adds checklist items', async ({ page }) => {
  await page.goto('/checklist');
  const firstItem = page.getByRole('checkbox', { name: 'Élément 1 à compléter' });
  await firstItem.click();
  await expect(firstItem).toBeChecked();

  await page.getByRole('button', { name: 'Ajouter un élément' }).click();
  const itemDialog = page.getByRole('dialog', { name: 'Nouvel élément' });
  await itemDialog.getByLabel("Nom de l'élément").fill('Panier');
  await itemDialog.getByRole('button', { name: 'Ajouter' }).click();
  await expect(page.getByRole('checkbox', { name: 'Panier' })).toBeVisible();
});
