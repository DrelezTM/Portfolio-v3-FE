import { expect, test } from '@playwright/test';
import { seedAuthSession, setupMockApi } from './helpers/mockApi';

test.describe('Auth Pages & Route Guards', () => {
  test('/login renders without navbar, has Back & theme toggle, and logs in to /dashboard', async ({ page }) => {
    await setupMockApi(page, { role: 'admin' });
    await page.goto('/login');

    await expect(page.locator('nav')).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
    await expect(page.getByRole('link', { name: /Back/i })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Toggle theme' })).toBeVisible();

    await page.getByLabel(/Email or Username/i).fill('superadmin');
    await page.getByLabel(/^Password$/i).fill('Password123');
    await page.getByRole('button', { name: /Sign In/i }).click();

    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByRole('heading', { name: /Welcome, Super Admin/i })).toBeVisible();
  });

  test('/register renders without navbar, has Back & theme toggle, and registers to /dashboard', async ({ page }) => {
    await setupMockApi(page, { role: 'author' });
    await page.goto('/register');

    await expect(page.locator('nav')).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'Create an account' })).toBeVisible();
    await expect(page.getByRole('link', { name: /Back/i })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Toggle theme' })).toBeVisible();

    await page.getByLabel(/Full Name/i).fill('New Author');
    await page.getByLabel(/Username/i).fill('new_author');
    await page.getByLabel(/Email/i).fill('new_author@example.test');
    await page.getByLabel(/^Password$/i).fill('Password123');
    await page.getByRole('button', { name: /Create Account/i }).click();

    await expect(page).toHaveURL(/\/dashboard$/);
  });

  test('unauthenticated /dashboard redirects to /login', async ({ page }) => {
    await setupMockApi(page);
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/\/login$/);
  });

  test('author role is redirected away from admin-only /dashboard/projects', async ({ page }) => {
    await setupMockApi(page, { role: 'author' });
    await seedAuthSession(page, 'author');

    await page.goto('/dashboard/projects');
    await expect(page).toHaveURL(/\/dashboard$/);

    // Author CAN access /dashboard/tags
    await page.goto('/dashboard/tags');
    await expect(page).toHaveURL(/\/dashboard\/tags$/);
    await expect(page.getByRole('heading', { name: 'Manage Tags' })).toBeVisible();
  });
});
