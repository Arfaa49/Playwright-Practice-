import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  //await page.goto('https://demoqa.com/');
  await page.goto('https://demoqa.com/', { waitUntil: 'networkidle' });
  await expect(page).toHaveTitle(/DEMOQA/);
});