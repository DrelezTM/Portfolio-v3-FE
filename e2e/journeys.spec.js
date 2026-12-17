import { expect, test } from '@playwright/test';
import { seedAuthSession, setupMockApi } from './helpers/mockApi';

test.describe('Journeys Dashboard Feature', () => {
  test.beforeEach(async ({ page }) => {
    await setupMockApi(page, { role: 'admin' });
    await seedAuthSession(page, 'admin');
  });

  test('renders index, create, and edit pages', async ({ page }) => {
    await page.goto('/dashboard/journeys');
    await expect(page.getByRole('heading', { name: 'Manage Journeys' })).toBeVisible();

    await page.goto('/dashboard/journeys/create');
    await expect(page.getByRole('heading', { name: 'Create Journey' })).toBeVisible();

    await page.goto('/dashboard/journeys/1/edit');
    await expect(page.getByRole('heading', { name: 'Edit Journey' })).toBeVisible();
  });
});
