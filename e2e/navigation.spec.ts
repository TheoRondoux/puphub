import { expect, mockApi, test } from './fixtures';

const pages = [
  { link: 'Besoins', heading: 'Suivi des besoins' },
  { link: 'Balades', heading: 'Balades' },
  { link: 'Exercices', heading: 'Exercices' },
  { link: 'Succès', heading: 'Succès' },
];

test('reaches the main pages without script errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await mockApi(page);
  await page.goto('/');

  const navigation = page.getByRole('navigation', { name: 'Navigation principale' });
  for (const { link, heading } of pages) {
    await navigation.getByRole('link', { name: link }).click();
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test('reaches reminders from home and goals from the profile on phones', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Large screens show them next to the profile');
  await mockApi(page);
  for (const { from, link, heading } of [
    { from: '/', link: 'Rappels', heading: 'Rappels' },
    { from: '/profile', link: 'Objectifs', heading: 'Exercices et succès' },
  ]) {
    await page.goto(from);
    await page.getByRole('link', { name: link, exact: true }).click();
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
  }
});
