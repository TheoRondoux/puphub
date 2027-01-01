import { expect, fakeBrowserPush, mockApi, PUPPY, test } from './fixtures';

const members = [
  { username: 'theo', role: 'OWNER', joinedAt: '2026-10-14T09:00:00' },
  { username: 'camille', role: 'MEMBER', joinedAt: '2026-12-02T18:30:00' },
];

test('shows a code to share the puppy', async ({ page }) => {
  await mockApi(page, { 'POST invitations': { code: 'K7P-4QD', expiresAt: '2027-01-03T16:20:00' } });
  await page.goto('/profile');

  await page.getByRole('button', { name: 'Partager le profil de Milo' }).click();
  const dialog = page.getByRole('dialog', { name: 'Partager Milo' });
  await expect(dialog.getByLabel('Code de partage')).toHaveText('K7P-4QD');

  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await dialog.getByRole('button', { name: 'Copier le code' }).click();
  await expect(dialog.getByRole('button', { name: 'Code copié' })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('K7P-4QD');
});

test('lets the owner remove someone', async ({ page }) => {
  let current = members;
  await mockApi(page, {
    'GET members': () => current,
    'DELETE members/camille': () => void (current = members.slice(0, 1)),
  });
  await page.goto('/profile');
  await page.getByRole('link', { name: 'Gérer les accès' }).click();

  await expect(page.getByText('Depuis le 02/12/2026')).toBeVisible();
  await page.getByRole('button', { name: 'Retirer camille' }).click();
  await page.getByRole('dialog', { name: 'Retirer camille ?' }).getByRole('button', { name: "Retirer l'accès" }).click();
  await expect(page.getByText("Personne d'autre n'a accès à Milo.")).toBeVisible();
});

test('gives a guest no way to invite, remove or delete', async ({ page }) => {
  await mockApi(page, { 'GET /puppies': { ...PUPPY, role: 'MEMBER' }, 'GET members': members });
  await page.goto('/profile');
  await expect(page.getByRole('link', { name: 'Qui suit Milo' })).toBeVisible();
  await expect(page.getByRole('button', { name: /Partager|Supprimer/ })).toHaveCount(0);

  await page.getByRole('link', { name: 'Qui suit Milo' }).click();
  await expect(page.getByRole('list', { name: 'Personnes' }).getByRole('listitem')).toHaveCount(2);
  await expect(page.getByRole('button', { name: /Retirer|Inviter/ })).toHaveCount(0);
});

test('joins the puppy of someone else with their code', async ({ page }) => {
  await fakeBrowserPush(page);
  let joined = false;
  let sent: unknown;
  await mockApi(page, {
    'POST /invitations/accept': (body) => {
      sent = body;
      joined = true;
      return { ...PUPPY, role: 'MEMBER' };
    },
  });
  await page.route('**/api/v1/puppies', (route) =>
    joined ? route.fallback() : route.fulfill({ status: 404, json: { detail: 'Puppy not found' } }),
  );
  await page.goto('/');
  await page.getByRole('button', { name: "On m'a partagé un chiot" }).click();
  await page.getByLabel('Code de partage').fill('k7p-4qd');
  await page.getByRole('button', { name: 'Rejoindre son carnet' }).click();

  await expect(page.getByRole('heading', { level: 1, name: 'Te voilà dans le carnet de Milo' })).toBeVisible();
  // The notifications are then offered by themselves, before the notebook.
  await page.getByRole('button', { name: 'Plus tard' }).click();
  await expect(page.getByRole('navigation', { name: 'Navigation principale' })).toBeVisible();
  expect(sent).toEqual({ code: 'K7P-4QD' });
});

test('says why a code is refused', async ({ page }) => {
  await mockApi(page);
  await page.route('**/api/v1/puppies', (route) => route.fulfill({ status: 404, json: { detail: 'Puppy not found' } }));
  await page.route('**/api/v1/invitations/accept', (route) => route.fulfill({ status: 404, json: { detail: 'Invitation not found' } }));
  await page.goto('/');
  await page.getByRole('button', { name: "On m'a partagé un chiot" }).click();
  await page.getByLabel('Code de partage').fill('AAA-AAA');
  await page.getByRole('button', { name: 'Rejoindre son carnet' }).click();

  await expect(page.getByRole('alert')).toHaveText("Ce code n'existe pas ou a expiré.");
  // The message goes away with the screen it is about.
  await page.getByRole('button', { name: 'Retour' }).click();
  await expect(page.getByRole('alert')).toHaveCount(0);
});
