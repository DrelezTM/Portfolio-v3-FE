import { expect, test } from '@playwright/test';
import { seedAuthSession, setupMockApi } from './helpers/mockApi';

test.describe('Categories Feature', () => {
  test('/categories and /categories/:slug show categories and related articles', async ({ page }) => {
    await setupMockApi(page);
    await page.goto('/categories');

    await expect(page.getByRole('heading', { name: 'Article Categories' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Backend Engineering' })).toBeVisible();

    await page.getByRole('link', { name: /View articles/i }).first().click();
    await expect(page).toHaveURL(/\/categories\/backend-engineering$/);
    await expect(page.getByRole('heading', { name: 'Backend Engineering' })).toBeVisible();
    await expect(page.getByText('Building Consistent Laravel APIs')).toBeVisible();
  });

  test('dashboard categories index, create, and edit', async ({ page }) => {
    await setupMockApi(page, { role: 'admin' });
    await seedAuthSession(page, 'admin');

    await page.goto('/dashboard/categories');
    await expect(page.getByRole('heading', { name: 'Manage Categories' })).toBeVisible();

    await page.goto('/dashboard/categories/create');
    await expect(page.getByRole('heading', { name: 'Create Category' })).toBeVisible();

    await page.goto('/dashboard/categories/1/edit');
    await expect(page.getByRole('heading', { name: 'Edit Category' })).toBeVisible();
  });
});
