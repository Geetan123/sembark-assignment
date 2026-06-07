import { test, expect } from '@playwright/test';

test('product detail page loads', async ({ page }) => {
  await page.goto('/');

  const firstProductLink = page.locator('article h2 a').first();
  await expect(firstProductLink).toBeVisible({ timeout: 15000 });
  await firstProductLink.click();

  await expect(page).toHaveURL(/\/product\/\d+\/details/);
  await expect(page.getByRole('button', { name: 'Add to Cart' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Back to products' })).toBeVisible();
});
