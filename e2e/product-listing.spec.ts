import { test, expect } from '@playwright/test';

test('product listing page loads', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
  await expect(page.getByLabel('Filter by category')).toBeVisible();
  await expect(page.getByLabel('Sort by price')).toBeVisible();

  // Wait for products to load from API
  await expect(page.locator('article').first()).toBeVisible({ timeout: 15000 });
});
