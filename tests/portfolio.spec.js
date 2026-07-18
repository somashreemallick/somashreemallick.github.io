import { test, expect } from '@playwright/test';

test('portfolio layout renders successfully', async ({ page }) => {
  await page.goto('/');
  
  // Navbar
  await expect(page.getByText('Somashree.', { exact: true }).first()).toBeVisible();
  
  // Hero
  await expect(page.getByText(/Hello, I'm Somashree/i)).toBeVisible();
  
  // Skills
  await expect(page.getByText('My Expertise')).toBeVisible();
  await expect(page.getByText('UI/UX Design')).toBeVisible();
  
  // Projects
  await expect(page.getByText('Featured Projects')).toBeVisible();
  await expect(page.getByText('Lumière Nail Polish')).toBeVisible();
  
  // Footer
  await expect(page.getByText(/All rights reserved/i)).toBeVisible();
});
