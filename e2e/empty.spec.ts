import { expect, mockApi, test } from './fixtures';

test('says so when a list has nothing yet', async ({ page }) => {
  await mockApi(page);
  for (const { path, title } of [
    { path: '/needs', title: 'Aucun besoin noté sur cette période' },
    { path: '/walks', title: 'Aucune balade sur cette période' },
    { path: '/obedience', title: 'Aucun exercice noté sur cette période' },
    { path: '/day', title: "Aucune étape aujourd'hui" },
    { path: '/checklist', title: 'La liste est vide' },
  ]) {
    await page.goto(path);
    await expect(page.getByText(title)).toBeVisible();
  }
});
