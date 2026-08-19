import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('returns HTTP 200', async ({ request }) => {
    const response = await request.get('/');
    expect(response.status()).toBe(200);
  });

  test('displays hero heading with data-testid', async ({ page }) => {
    await page.goto('/');
    const heading = page.getByTestId('hero-heading');
    await expect(heading).toBeVisible();
    await expect(heading).toHaveText(/Giải pháp công nghệ/);
  });

  test('hero heading is an h1 element', async ({ page }) => {
    await page.goto('/');
    const heading = page.locator('h1[data-testid="hero-heading"]');
    await expect(heading).toBeVisible();
  });
});
