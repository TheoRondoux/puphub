import { expect, mockApi, test } from './fixtures';

const phonePages = [
  { link: 'Suivi', heading: 'Les besoins' },
  { link: 'Dressage', heading: 'Le dressage' },
  { link: 'Tampons', heading: /Les tampons de Milo/ },
  { link: 'Carnet', heading: /Le carnet de Milo/ },
];
const desktopPages = [
  { link: 'Ma journée', heading: 'Ma journée' },
  { link: 'Besoins', heading: 'Tous les besoins' },
  { link: 'Balades', heading: 'Toutes les balades' },
  { link: 'Exercices', heading: 'Tous les exercices' },
  { link: 'Objectifs', heading: 'Les objectifs' },
  { link: 'Tampons', heading: /Les tampons de Milo/ },
];

test('reaches the main pages without script errors', async ({ page, isMobile }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await mockApi(page);
  await page.goto('/');

  const navigation = page.getByRole('navigation', { name: 'Navigation principale' });
  for (const { link, heading } of isMobile ? phonePages : desktopPages) {
    await navigation.getByRole('link', { name: link }).click();
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test('reaches reminders from home and goals from the profile on phones', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Large screens show them next to the profile');
  await mockApi(page);
  for (const { from, link, heading } of [
    { from: '/', link: 'Rappels', heading: 'Les rappels' },
    { from: '/profile', link: 'Objectifs', heading: 'Les objectifs' },
  ]) {
    await page.goto(from);
    await page.getByRole('link', { name: link, exact: true }).click();
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
  }
});

test('starts each page from its top on phones', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Only phones go back to the top');
  await mockApi(page);
  await page.setViewportSize({ width: 390, height: 500 });
  await page.goto('/');
  await expect(page.getByText('Une page toute blanche')).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);

  await page.getByRole('navigation', { name: 'Navigation principale' }).getByRole('link', { name: 'Suivi' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Les besoins' })).toBeVisible();
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
});

test('reads any page again when it is pulled down on phones', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Large screens have no pull to refresh');
  let reads = 0;
  await mockApi(page, {
    'GET checklist': () => {
      reads += 1;
      return [];
    },
  });
  await page.goto('/checklist');
  await expect(page.getByText('Une page toute blanche')).toBeVisible();
  const before = reads;

  const touch = (type: 'touchstart' | 'touchmove' | 'touchend', clientY: number) =>
    page.getByRole('heading', { level: 1 }).evaluate(
      (target, [type, clientY]) => {
        const at = [new Touch({ identifier: 1, target, clientX: 100, clientY })];
        const touches = type === 'touchend' ? [] : at;
        target.dispatchEvent(new TouchEvent(type, { bubbles: true, touches, changedTouches: at }));
      },
      [type, clientY] as const,
    );
  const indicator = page.getByTestId('pull-indicator');

  // The icon shows while the page is pulled, and nothing is read before the finger lets go.
  await touch('touchstart', 100);
  await touch('touchmove', 300);
  await expect(indicator).toBeVisible();
  expect(reads).toBe(before);
  await touch('touchend', 300);
  await expect.poll(() => reads).toBeGreaterThan(before);
  await expect(indicator).toBeHidden();
});
