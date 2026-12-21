import { test, expect } from '@playwright/test';

/**
 * Scenario: EPAM Services - Explore Our Client Work
 * 1. Navigate to https://www.epam.com/
 * 2. Select "Services" from the header menu
 * 3. Click the "Explore Our Client Work" link
 * 4. Verify the "Client Work" text is visible
 */
test.describe('EPAM - Services navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
  });

  test('user can reach Client Work from the Services menu', async ({ page }) => {
    await test.step('Navigate to the EPAM home page', async () => {
      await page.goto('https://www.epam.com/');
      await expect(page).toHaveTitle(/EPAM/i);
    });

    await test.step('Dismiss the cookie consent banner if present', async () => {
      const accept = page.getByRole('button', { name: /accept all|accept cookies/i });
      if (await accept.isVisible().catch(() => false)) await accept.click();
    });

    await test.step('Select "Services" from the header menu', async () => {
      const services = page.getByRole('link', { name: 'Services', exact: true }).first();
      await expect(services).toBeVisible();
      await services.click();
    });

    await test.step('Click the "Explore Our Client Work" link', async () => {
      const link = page.getByRole('link', { name: /explore our client work/i }).first();
      await link.scrollIntoViewIfNeeded();
      await expect(link).toBeVisible();
      await link.click();
    });

    await test.step('Verify the "Client Work" text is visible', async () => {
      await expect(page.getByRole('heading', { name: /client work/i }).first()).toBeVisible();
    });
  });
});