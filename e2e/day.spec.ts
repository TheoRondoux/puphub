import type { DayStep } from '../src/api/day/types';
import { expect, mockApi, test } from './fixtures';

const lunch: DayStep = {
  id: 1,
  date: '2026-12-27',
  titleCode: 'LUNCH',
  title: null,
  category: 'MEAL',
  status: 'TODO',
  plannedTime: '12:00',
  actualTime: null,
  location: null,
  note: null,
};

test('edits, adds and removes steps of the day', async ({ page, isMobile }) => {
  let steps = [lunch];
  await mockApi(page, {
    'GET days/2026-12-27': () => ({
      date: '2026-12-27',
      steps,
      totalCount: steps.length,
      doneCount: steps.filter((step) => step.status === 'DONE').length,
    }),
    'PUT days/steps/1': (input) => (steps = [{ ...lunch, ...input }])[0],
    'POST days/2026-12-27/steps': (input) => steps[steps.push({ ...lunch, ...input, id: 2 }) - 1],
    'DELETE days/steps/2': () => {
      steps = steps.filter((step) => step.id !== 2);
      return undefined;
    },
  });
  await page.goto('/day');
  await expect(page.getByText('0 étapes faites sur 1')).toBeVisible();
  // Large screens keep the next step open next to the list, phones open it in a dialog.
  const editor = page.getByRole(isMobile ? 'dialog' : 'region', { name: isMobile ? 'Repas du midi' : 'Étape choisie' });

  await page.getByRole('button', { name: '12:00 Repas du midi, À faire' }).click();
  await editor.getByRole('button', { name: 'Faite', exact: true }).click();
  await editor.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page.getByText('1 étapes faites sur 1')).toBeVisible();

  await page.getByRole('button', { name: 'Ajouter une étape' }).click();
  const creation = page.getByRole('dialog', { name: 'Nouvelle étape' });
  await creation.getByLabel('Titre').fill('Brossage');
  await creation.getByLabel('Heure prévue').fill('19:00');
  await creation.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page.getByText('1 étapes faites sur 2')).toBeVisible();

  await page.getByRole('button', { name: '19:00 Brossage, À faire' }).click();
  await page.getByRole('button', { name: "Supprimer l'étape" }).click();
  await expect(page.getByText('1 étapes faites sur 1')).toBeVisible();
});
