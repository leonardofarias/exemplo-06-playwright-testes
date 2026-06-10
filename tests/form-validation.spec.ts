import { test, expect } from '@playwright/test';

test.describe('Form Submission', () => {
  test('should submit form successfully and update the list', async ({ page }) => {
    await page.goto('/vanilla-js-web-app-example/');
    
    // Get initial count of articles
    const initialArticles = await page.locator('article').count();
    
    // Fill in the form with valid data
    await page.getByRole('textbox', { name: 'Image Title' }).fill('Test Image');
    await page.getByRole('textbox', { name: 'Image URL' }).fill('https://example.com/test.jpg');
    
    // Submit the form
    await page.getByRole('button', { name: 'Submit Form' }).click();
    
    // Wait for the new article to appear
    await page.waitForSelector('article:has-text("Test Image")');
    
    // Verify that a new article was added
    const finalArticles = await page.locator('article').count();
    expect(finalArticles).toBe(initialArticles + 1);
    
    // Verify the new article contains the submitted title
    await expect(page.getByText('Test Image')).toBeVisible();
  });

  test('should clear form after successful submission', async ({ page }) => {
    await page.goto('/vanilla-js-web-app-example/');
    
    // Fill in the form
    await page.getByRole('textbox', { name: 'Image Title' }).fill('Test Image');
    await page.getByRole('textbox', { name: 'Image URL' }).fill('https://example.com/test.jpg');
    
    // Submit the form
    await page.getByRole('button', { name: 'Submit Form' }).click();
    
    // Wait for the submission to complete
    await page.waitForSelector('article:has-text("Test Image")');
    
    // Verify form fields are cleared after submission
    const titleValue = await page.getByRole('textbox', { name: 'Image Title' }).inputValue();
    const urlValue = await page.getByRole('textbox', { name: 'Image URL' }).inputValue();
    
    expect(titleValue).toBe('');
    expect(urlValue).toBe('');
  });
});

test.describe('Form Validation', () => {
  test('should show validation error when both fields are empty', async ({ page }) => {
    await page.goto('/vanilla-js-web-app-example/');
    
    // Submit form with empty fields
    await page.getByRole('button', { name: 'Submit Form' }).click();
    
    // Check for validation messages
    await expect(page.getByText('Please type a title for the image.')).toBeVisible();
    await expect(page.getByText('Please type a valid URL')).toBeVisible();
  });

  test('should show validation error when title is empty', async ({ page }) => {
    await page.goto('/vanilla-js-web-app-example/');
    
    // Fill only URL field
    await page.getByRole('textbox', { name: 'Image URL' }).fill('https://example.com/test.jpg');
    
    // Submit form
    await page.getByRole('button', { name: 'Submit Form' }).click();
    
    // Check for title validation message
    await expect(page.getByText('Please type a title for the image.')).toBeVisible();
    
    // URL validation should not appear since URL is valid
    await expect(page.getByText('Please type a valid URL')).not.toBeVisible();
  });

  test('should show validation error when URL is empty', async ({ page }) => {
    await page.goto('/vanilla-js-web-app-example/');
    
    // Fill only title field
    await page.getByRole('textbox', { name: 'Image Title' }).fill('Test Image');
    
    // Submit form
    await page.getByRole('button', { name: 'Submit Form' }).click();
    
    // Check for URL validation message
    await expect(page.getByText('Please type a valid URL')).toBeVisible();
    
    // Title validation should not appear since title is filled
    await expect(page.getByText('Please type a title for the image.')).not.toBeVisible();
  });

  test('should show validation error for invalid URL format', async ({ page }) => {
    await page.goto('/vanilla-js-web-app-example/');
    
    // Fill form with invalid URL
    await page.getByRole('textbox', { name: 'Image Title' }).fill('Invalid URL Test');
    await page.getByRole('textbox', { name: 'Image URL' }).fill('not-a-valid-url');
    
    // Submit form
    await page.getByRole('button', { name: 'Submit Form' }).click();
    
    // Check for URL validation message
    await expect(page.getByText('Please type a valid URL')).toBeVisible();
    
    // Title validation should not appear since title is filled
    await expect(page.getByText('Please type a title for the image.')).not.toBeVisible();
  });

  test('should not add item to list when validation fails', async ({ page }) => {
    await page.goto('/vanilla-js-web-app-example/');
    
    // Get initial count of articles
    const initialArticles = await page.locator('article').count();
    
    // Try to submit with empty fields
    await page.getByRole('button', { name: 'Submit Form' }).click();
    
    // Verify no new article was added
    const finalArticles = await page.locator('article').count();
    expect(finalArticles).toBe(initialArticles);
  });
});