import { expect, test } from '@playwright/test';
import { seedAuthSession, setupMockApi } from './helpers/mockApi';

test.describe('Certificates Dashboard Feature', () => {
  test.beforeEach(async ({ page }) => {
    await setupMockApi(page, { role: 'admin' });
    await seedAuthSession(page, 'admin');
  });

  test('renders index, create, and edit pages', async ({ page }) => {
    await page.goto('/dashboard/certificates');
    await expect(page.getByRole('heading', { name: 'Manage Certificates' })).toBeVisible();

    await page.goto('/dashboard/certificates/create');
    await expect(page.getByRole('heading', { name: 'Create Certificate' })).toBeVisible();

    await page.goto('/dashboard/certificates/1/edit');
    await expect(page.getByRole('heading', { name: 'Edit Certificate' })).toBeVisible();
  });
});
