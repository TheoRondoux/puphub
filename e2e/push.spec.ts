import { readFileSync } from 'node:fs';
import type { Page } from '@playwright/test';
import type { StepTitleCode } from '../src/api/day/types';
import { getStepTitle } from '../src/shared/dayStep';
import { type Answers, expect, fakeBrowserPush, mockApi, PUPPY, SUBSCRIPTION, test } from './fixtures';

const REMINDERS = {
  walkTimes: ['08:00'],
  mealTimes: ['07:30'],
  walkReminderMinutesBefore: 10,
  solitudeTime: '16:00',
  quietHoursEnabled: true,
  quietStart: '22:00',
  quietEnd: '07:00',
};

test('subscribes the device, then unsubscribes it', async ({ page }) => {
  await fakeBrowserPush(page);
  const calls: [string, unknown][] = [];
  await mockApi(page, {
    'GET reminder-settings': REMINDERS,
    'POST /push/subscriptions': (body) => void calls.push(['POST', body]),
    'DELETE /push/subscriptions': (body) => void calls.push(['DELETE', body]),
  });
  await page.goto('/reminders');

  const device = page.getByRole('switch', { name: 'Notifications sur cet appareil' });
  await expect(device).not.toBeChecked();
  await device.click();
  await expect(device).toBeChecked();
  expect(calls[0]).toEqual(['POST', SUBSCRIPTION]);

  await device.click();
  await expect(device).not.toBeChecked();
  expect(calls.at(-1)).toEqual(['DELETE', { endpoint: SUBSCRIPTION.endpoint }]);
});

test('saves the reminders chosen by the account', async ({ page, isMobile }) => {
  let preferences = { walkReminderEnabled: true, mealReminderEnabled: true, solitudeReminderEnabled: true };
  await mockApi(page, {
    'GET reminder-settings': REMINDERS,
    'GET /push/preferences': () => preferences,
    'PUT /push/preferences': (body) => (preferences = body),
  });
  await page.goto('/reminders');

  const meals = page.getByRole('switch', { name: 'Repas' });
  await meals.click();
  await expect(meals).not.toBeChecked();
  expect(preferences).toEqual({ walkReminderEnabled: true, mealReminderEnabled: false, solitudeReminderEnabled: true });

  // The next outing is only shown on phones.
  if (!isMobile) return;
  await page.goto('/walks');
  await page.getByRole('switch', { name: 'Rappels de sortie' }).click();
  await expect.poll(() => preferences.walkReminderEnabled).toBe(false);
});

test('explains a blocked permission', async ({ page }) => {
  await fakeBrowserPush(page, 'denied');
  await mockApi(page, { 'GET reminder-settings': REMINDERS });
  await page.goto('/reminders');

  await expect(page.getByText('Bloquées : autorise-les dans les réglages du navigateur')).toBeVisible();
  await expect(page.getByRole('switch', { name: 'Notifications sur cet appareil' })).toBeHidden();
});

test('says why the device was not subscribed', async ({ page }) => {
  await fakeBrowserPush(page);
  await page.addInitScript(() => {
    Object.assign(window.Notification, { requestPermission: async () => 'default' });
  });
  await mockApi(page, { 'GET reminder-settings': REMINDERS });
  await page.goto('/reminders');

  await page.getByRole('switch', { name: 'Notifications sur cet appareil' }).click();
  await expect(page.getByRole('alert')).toContainText("La permission n'a pas été accordée");
});

test('locks the switch while the device is being subscribed', async ({ page }) => {
  await fakeBrowserPush(page);
  await page.addInitScript(() => {
    // The user has not answered the permission prompt yet.
    Object.assign(window.Notification, { requestPermission: () => new Promise(() => {}) });
  });
  await mockApi(page, { 'GET reminder-settings': REMINDERS });
  await page.goto('/reminders');

  const device = page.getByRole('switch', { name: 'Notifications sur cet appareil' });
  await device.click();
  await expect(device).toBeDisabled();
  await expect(page.getByText('Un instant…')).toBeVisible();
});

test('keeps the times editable on a server without notifications', async ({ page }) => {
  await mockApi(page, { 'GET reminder-settings': REMINDERS });
  await page.route('**/api/v1/push/**', (route) => route.fulfill({ status: 503, json: { detail: 'Not configured' } }));
  await page.goto('/reminders');

  await expect(page.getByText('Les notifications ne sont pas configurées sur ce serveur.')).toBeVisible();
  await expect(page.getByRole('switch', { name: 'Repas' })).toBeHidden();
  await expect(page.getByRole('switch', { name: 'Silence la nuit' })).toBeChecked();
  await expect(page.getByRole('button', { name: 'Modifier : Repas' })).toBeVisible();
});

/** An account without a puppy yet, which joins one with a code. */
async function joinPuppy(page: Page, answers: Answers = {}) {
  let joined = false;
  await mockApi(page, {
    'POST /invitations/accept': () => {
      joined = true;
      return PUPPY;
    },
    ...answers,
  });
  await page.route('**/api/v1/puppies', (route) =>
    joined ? route.fallback() : route.fulfill({ status: 404, json: { detail: 'Puppy not found' } }),
  );
  await page.goto('/');
  await page.getByRole('button', { name: "On m'a partagé un chiot" }).click();
  await page.getByLabel('Code de partage').fill('K7P-4QD');
  await page.getByRole('button', { name: 'Rejoindre son carnet' }).click();
  await page.getByRole('button', { name: 'Ouvrir le carnet' }).click();
}

const question = (page: Page) => page.getByRole('heading', { level: 1, name: 'Activer les notifications ?' });

test('offers the notifications before opening a joined notebook', async ({ page }) => {
  await fakeBrowserPush(page);
  const subscribed: unknown[] = [];
  await joinPuppy(page, {
    'POST /push/subscriptions': (body) => void subscribed.push(body),
    'GET reminder-settings': REMINDERS,
  });

  await expect(question(page)).toBeVisible();
  await page.getByRole('button', { name: 'Activer les notifications' }).click();
  await expect(page.getByRole('heading', { level: 1, name: /Milo/ })).toBeVisible();
  expect(subscribed).toEqual([SUBSCRIPTION]);

  // Without reloading: what the welcome screen read before the tap must not linger.
  await page.getByRole('link', { name: 'Rappels' }).first().click();
  await expect(page.getByRole('switch', { name: 'Notifications sur cet appareil' })).toBeChecked();
});

test('opens the notebook without notifications when asked to wait', async ({ page }) => {
  await fakeBrowserPush(page);
  await joinPuppy(page);

  await page.getByRole('button', { name: 'Plus tard' }).click();
  await expect(page.getByRole('heading', { level: 1, name: /Milo/ })).toBeVisible();
});

test('does not offer notifications that could not be turned on', async ({ page }) => {
  await fakeBrowserPush(page, 'denied');
  await joinPuppy(page);

  await expect(page.getByRole('heading', { level: 1, name: /Milo/ })).toBeVisible();
});

/** Runs public/sw.js against a stand-in worker and returns what it shows for a message. */
async function notificationFor(message: object) {
  const listeners: Record<string, (event: object) => unknown> = {};
  const shown: { title: string; body: string }[] = [];
  const worker = {
    addEventListener: (name: string, listener: (event: object) => unknown) => (listeners[name] = listener),
    registration: {
      showNotification: async (title: string, { body }: { body: string }) => void shown.push({ title, body }),
    },
  };
  new Function('self', readFileSync('public/sw.js', 'utf8'))(worker);
  listeners.push({ data: { json: () => message }, waitUntil: () => {} });
  return shown[0];
}

test('words the notifications like the app', async () => {
  const codes: StepTitleCode[] = [
    'BREAKFAST', 'LUNCH', 'DINNER', 'MORNING_WALK', 'WALK', 'LAST_WALK', 'SOLITUDE_SESSION',
  ];
  for (const titleCode of codes) {
    const step = { titleCode, title: null } as Parameters<typeof getStepTitle>[0];
    expect((await notificationFor({ titleCode })).title).toBe(getStepTitle(step));
  }
  const message = { type: 'WALK', titleCode: 'WALK', title: 'Parc', plannedTime: '08:00:00', puppyName: 'Milo' };
  expect(await notificationFor(message)).toEqual({ title: 'Parc', body: 'Milo · prévu à 08:00' });
});
