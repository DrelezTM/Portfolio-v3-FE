import { expect, test } from '@playwright/test';
import { seedAuthSession, setupMockApi } from './helpers/mockApi';

test.describe('Projects Dashboard Feature', () => {
  test.beforeEach(async ({ page }) => {
    await setupMockApi(page, { role: 'admin' });
    await seedAuthSession(page, 'admin');
  });

  test('renders index, create, and edit pages', async ({ page }) => {
    await page.goto('/dashboard/projects');
    await expect(page.getByRole('heading', { name: 'Manage Projects' })).toBeVisible();

    await page.goto('/dashboard/projects/create');
    await expect(page.getByRole('heading', { name: 'Create Project' })).toBeVisible();

    await page.goto('/dashboard/projects/1/edit');
    await expect(page.getByRole('heading', { name: 'Edit Project' })).toBeVisible();
  });
});
