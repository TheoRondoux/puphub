import { expect, mockApi, test } from './fixtures';

test('provides what is needed to add the app to the home screen', async ({ page, request }) => {
  await mockApi(page);
  await page.goto('/');
  const manifestPath = await page.locator('link[rel="manifest"]').getAttribute('href');
  const manifest = await (await request.get(manifestPath!)).json();
  expect(manifest.display).toBe('standalone');

  const touchIcon = await page.locator('link[rel="apple-touch-icon"]').getAttribute('href');
  for (const path of [touchIcon!, ...manifest.icons.map((icon: { src: string }) => icon.src)]) {
    const response = await request.get(path);
    expect(response.headers()['content-type'], path).toBe('image/png');
  }
});
