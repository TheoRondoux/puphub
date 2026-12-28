import { expect, mockApi, test } from './fixtures';

const need = { type: 'PEE', outdoor: true, location: null, note: null };

test('goes back through the needs, seven days at a time', async ({ page }) => {
  await mockApi(page);
  const asked: string[] = [];
  await page.route('**/needs?*', (route) => {
    const query = new URL(route.request().url()).searchParams;
    asked.push(`${query.get('from')} ${query.get('to')}`);
    const latest = query.get('to') === '2026-12-27';
    return route.fulfill({
      json: latest
        ? [
            { ...need, id: 3, occurredAt: '2026-12-27T10:15:00' },
            { ...need, id: 2, occurredAt: '2026-12-26T21:00:00' },
            { ...need, id: 1, occurredAt: '2026-12-26T08:00:00' },
          ]
        : [{ ...need, id: 4, type: 'POO', occurredAt: '2026-12-16T09:00:00' }],
    });
  });
  await page.goto('/needs');

  await expect(page.getByRole('region', { name: "Aujourd'hui" }).getByRole('button')).toHaveText(['10:15 · Pipi']);
  await expect(page.getByRole('region', { name: 'Hier' }).getByRole('button')).toHaveText(['08:00 · Pipi', '21:00 · Pipi']);
  await expect(page.getByRole('button', { name: '7 jours suivants' })).toBeDisabled();

  await page.getByRole('button', { name: '7 jours précédents' }).click();
  await expect(page.getByText('Du 14 déc. au 20 déc.')).toBeVisible();
  await expect(page.getByRole('region', { name: 'Mercredi 16 décembre' })).toContainText('09:00 · Caca');

  await page.getByRole('button', { name: '7 jours suivants' }).click();
  await expect(page.getByRole('region', { name: "Aujourd'hui" })).toBeVisible();
  expect(asked).toContain('2026-12-21 2026-12-27');
  expect(asked).toContain('2026-12-14 2026-12-20');
});

test('keeps the chosen command from a period to the next', async ({ page }) => {
  await mockApi(page);
  // A command archived since: it is only known from its sessions.
  await page.route('**/exercises?*', (route) =>
    route.fulfill({
      json: new URL(route.request().url()).searchParams.get('to') === '2026-12-27'
        ? [{ id: 1, commandId: 9, commandName: 'Pas bouger', aloneMinutes: null, success: true, occurredAt: '2026-12-27T10:00:00', note: null }]
        : [],
    }),
  );
  await page.goto('/obedience');

  const chip = page.getByRole('button', { name: 'Pas bouger', exact: true });
  await chip.click();
  await page.getByRole('button', { name: '7 jours précédents' }).click();

  await expect(chip).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('Aucun exercice noté sur cette période')).toBeVisible();
});
