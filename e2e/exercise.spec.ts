import { expect, mockApi, test } from './fixtures';

const commands = [{ id: 1, name: 'Assis', recentSuccesses: 0, recentAttempts: 0 }];
const session = { success: true, occurredAt: '2026-12-27T10:00:00', note: null };

test('edits and deletes an exercise of the day', async ({ page }) => {
  let exercises: any[] = [{ ...session, id: 7, commandId: 1, commandName: 'Assis', aloneMinutes: null }];
  let sent: unknown;
  await mockApi(page, {
    'GET commands': commands,
    'GET exercises': () => exercises,
    'PUT exercises/7': (input) => {
      sent = input;
      exercises = [{ ...exercises[0], ...input, commandName: null }];
      return exercises[0];
    },
    'DELETE exercises/7': () => {
      exercises = [];
      return undefined;
    },
  });
  await page.goto('/obedience/history');

  await page.getByRole('button', { name: /^Modifier : Assis, réussi/ }).click();
  const dialog = page.getByRole('dialog', { name: "Modifier l'exercice" });
  await dialog.getByRole('button', { name: 'Seul' }).click();
  await dialog.getByLabel('Durée seul (minutes)').fill('45');
  await dialog.getByRole('button', { name: 'Raté' }).click();
  await dialog.getByLabel('Note libre').fill('Un peu agité');
  await dialog.getByRole('button', { name: 'Enregistrer' }).click();

  await expect(dialog).toBeHidden();
  expect(sent).toEqual({ commandId: null, aloneMinutes: 45, success: false, note: 'Un peu agité' });

  await page.getByRole('button', { name: /^Modifier : Seul 45 min, raté/ }).click();
  await dialog.getByRole('button', { name: 'Supprimer' }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByRole('button', { name: /^Modifier : Seul 45 min, raté/ })).toBeHidden();
});

test('renames a command, then stops tracking it', async ({ page, isMobile }) => {
  let tracked = [...commands, { id: 2, name: 'Couché', recentSuccesses: 0, recentAttempts: 0 }];
  await mockApi(page, {
    'GET commands': () => tracked,
    'PUT commands/1': ({ name }) => {
      tracked = tracked.map((command) => (command.id === 1 ? { ...command, name } : command));
      return tracked[0];
    },
    'DELETE commands/1': () => {
      tracked = tracked.filter((command) => command.id !== 1);
      return undefined;
    },
  });
  await page.goto('/goals');
  await page.getByRole('button', { name: 'Modifier la commande Assis' }).click();
  const dialog = page.getByRole('dialog', { name: 'Modifier la commande' });
  await dialog.getByLabel('Nom de la commande').fill('Assieds-toi');
  await dialog.getByRole('button', { name: 'Enregistrer' }).click();

  const renamed = page.getByRole('button', { name: 'Modifier la commande Assieds-toi' });
  await renamed.click();
  await dialog.getByRole('button', { name: 'Supprimer' }).click();
  await page.getByRole('dialog', { name: 'Supprimer « Assieds-toi » ?' }).getByRole('button', { name: 'Supprimer' }).click();
  await expect(renamed).toBeHidden();

  // The form falls back to a command still tracked.
  await page.goto('/obedience');
  if (!isMobile) return;
  await page.getByRole('button', { name: 'Noter un exercice' }).click();
  await expect(page.getByRole('dialog').getByRole('button', { name: 'Couché' })).toHaveAttribute('aria-pressed', 'true');
});
