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

test('asks for the puppy when the account has none', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('mock:no-puppy', '1'));
  await page.goto('/');
  await page.getByRole('button', { name: 'Ajouter mon chiot' }).click();

  const dialog = page.getByRole('dialog', { name: 'Mon chiot' });
  await dialog.getByLabel('Nom du chien').fill('Nala');
  await dialog.getByLabel('Date de naissance').fill('2026-10-01');
  await dialog.getByRole('button', { name: 'Enregistrer' }).click();

  await expect(page.getByRole('heading', { level: 1, name: /Nala/ })).toBeVisible();
});

test('changes the cleanliness goals from the needs page', async ({ page }) => {
  await page.goto('/needs');
  const goals = page.getByRole('region', { name: 'Objectifs de propreté' });
  await goals.getByRole('button', { name: 'Modifier les objectifs' }).click();

  const dialog = page.getByRole('dialog', { name: 'Objectifs de propreté' });
  await dialog.getByLabel("Nuits d'affilée sans accident").fill('10');
  await dialog.getByRole('button', { name: 'Enregistrer' }).click();

  await expect(dialog).toBeHidden();
  await expect(goals.getByText("10 nuits d'affilée")).toBeVisible();
});
