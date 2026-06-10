import { test, expect } from '@playwright/test';

test('goes to correct URL path', async ({ page }) => {
  await page.goto('/vanilla-js-web-app-example/');
  // Verify we're on the correct path
  await expect(page).toHaveURL(/\/vanilla-js-web-app-example\//);
});

test('displays image form elements', async ({ page }) => {
  await page.goto('/vanilla-js-web-app-example/');
  // Check for form elements based on the site structure
  const pageTitle = page.getByText('Image Title');
  await expect(pageTitle).toBeVisible();
  
  const imageUrl = page.getByText('Image URL');
  await expect(imageUrl).toBeVisible();
});

test('displays sample images', async ({ page }) => {
  await page.goto('/vanilla-js-web-app-example/');
  // Check for sample images that exist on the site
  await expect(page.getByText('AI Alien')).toBeVisible();
  await expect(page.getByText('Predator Night Vision')).toBeVisible();
  await expect(page.getByText('ET Bilu')).toBeVisible();
});