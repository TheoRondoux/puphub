import { expect, mockApi, test } from './fixtures';

const need = { type: 'PEE', outdoor: true, location: null, note: null };
const needs = [
  { ...need, id: 3, occurredAt: '2026-12-27T10:15:00' },
  { ...need, id: 2, occurredAt: '2026-12-26T21:00:00', outdoor: false },
  { ...need, id: 1, type: 'POO', occurredAt: '2026-12-16T09:00:00' },
];

test('lists the needs since the arrival, with filters and a calendar', async ({ page, isMobile }) => {
  await mockApi(page, { 'GET needs': needs });
  await page.goto('/needs/history');

  await expect(page.getByRole('region', { name: "Aujourd'hui" })).toContainText('1 sur 1 dehors');
  await expect(page.getByRole('region', { name: 'Hier' })).toContainText('Pipi, accident');

  await page.getByRole('button', { name: 'Accidents', exact: true }).click();
  await expect(page.getByRole('region', { name: "Aujourd'hui" })).toBeHidden();

  await page.getByRole('button', { name: 'Tout', exact: true }).click();
  if (isMobile) await page.getByRole('button', { name: 'Afficher le calendrier' }).click();
  await page.getByRole('button', { name: 'Mercredi 16 décembre', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Mercredi 16 décembre' })).toContainText('Caca');
  await expect(page.getByRole('region', { name: 'Hier' })).toBeHidden();
});
