import { expect, mockApi, test } from './fixtures';

test('says so when a list has nothing yet', async ({ page }) => {
  await mockApi(page);
  for (const { path, title } of [
    { path: '/', title: 'Une page toute blanche' },
    { path: '/needs/history', title: 'Une page toute blanche' },
    { path: '/walks/history', title: 'Une page toute blanche' },
    { path: '/obedience/history', title: 'Une page toute blanche' },
    { path: '/day', title: 'Une page toute blanche' },
    { path: '/checklist', title: 'Une page toute blanche' },
  ]) {
    await page.goto(path);
    await expect(page.getByText(title)).toBeVisible();
  }
});
