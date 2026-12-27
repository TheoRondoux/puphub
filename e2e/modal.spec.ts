import { expect, test } from './fixtures';

test('animates dialogs when they open and close', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => {
    document.addEventListener('animationstart', (event) => {
      document.body.dataset.animations = `${document.body.dataset.animations ?? ''} ${event.animationName}`;
    });
  });
  const dialog = page.getByRole('dialog', { name: 'Nouveau besoin' });

  await page.getByRole('button', { name: 'Besoin', exact: true }).click();
  await expect(page.locator('body')).toHaveAttribute('data-animations', /(sheet|pop)-in/);

  await dialog.getByRole('button', { name: 'Fermer' }).click();
  await expect(dialog).toBeHidden();
  await expect(page.locator('body')).toHaveAttribute('data-animations', /(sheet|pop)-out/);
});

test('closes dialogs at once when motion is reduced', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Besoin', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Nouveau besoin' });

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});
