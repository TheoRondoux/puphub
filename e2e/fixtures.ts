import { test as base, expect } from '@playwright/test';

/** Freezes the clock on the day shown in the mockup so the data is predictable. */
export const test = base.extend({
  page: async ({ page }, use) => {
    await page.clock.setFixedTime(new Date('2026-12-27T16:20:00+01:00'));
    await use(page);
  },
});

export { expect };
