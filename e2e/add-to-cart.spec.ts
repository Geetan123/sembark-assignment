import { test, expect } from '@playwright/test';

test('add to cart flow', async ({ page }) => {
  await page.goto('/');

  const firstProductLink = page.locator('article h2 a').first();
  await expect(firstProductLink).toBeVisible({ timeout: 15000 });
  await firstProductLink.click();

  await page.getByRole('button', { name: 'Add to Cart' }).click();
  await expect(page.getByRole('button', { name: 'Added to cart!' })).toBeVisible();

  await page.getByRole('link', { name: /Cart/ }).click();
  await expect(page).toHaveURL('/cart');
  await expect(page.getByRole('heading', { name: 'Your Cart' })).toBeVisible();
  await expect(page.locator('li').first()).toBeVisible();
});
