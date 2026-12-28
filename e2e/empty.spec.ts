import { expect, mockApi, test } from './fixtures';

test('says so when a list has nothing yet', async ({ page }) => {
  await mockApi(page);
  for (const { path, title } of [
    { path: '/needs', title: "Aucun besoin noté aujourd'hui" },
    { path: '/walks', title: 'Aucune balade enregistrée' },
    { path: '/obedience', title: "Aucun exercice noté aujourd'hui" },
    { path: '/day', title: "Aucune étape aujourd'hui" },
    { path: '/checklist', title: 'La liste est vide' },
  ]) {
    await page.goto(path);
    await expect(page.getByText(title)).toBeVisible();
  }
});
