import { expect, test } from '@playwright/test';
import { seedAuthSession, setupMockApi } from './helpers/mockApi';

test.describe('Users Dashboard Feature', () => {
  test.beforeEach(async ({ page }) => {
    await setupMockApi(page, { role: 'admin' });
    await seedAuthSession(page, 'admin');
  });

  test('renders index, create, and edit pages', async ({ page }) => {
    await page.goto('/dashboard/users');
    await expect(page.getByRole('heading', { name: 'Manage Users' })).toBeVisible();

    await page.goto('/dashboard/users/create');
    await expect(page.getByRole('heading', { name: 'Create User' })).toBeVisible();

    await page.goto('/dashboard/users/2/edit');
    await expect(page.getByRole('heading', { name: 'Edit User' })).toBeVisible();
  });
});
