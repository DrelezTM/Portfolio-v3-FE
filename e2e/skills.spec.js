import { expect, test } from '@playwright/test';
import { seedAuthSession, setupMockApi } from './helpers/mockApi';

test.describe('Skills Dashboard Feature', () => {
  test.beforeEach(async ({ page }) => {
    await setupMockApi(page, { role: 'admin' });
    await seedAuthSession(page, 'admin');
  });

  test('renders index, group create/edit, and item create/edit pages', async ({ page }) => {
    await page.goto('/dashboard/skills');
    await expect(page.getByRole('heading', { name: 'Manage Skills' })).toBeVisible();

    await page.goto('/dashboard/skills/groups/create');
    await expect(page.getByRole('heading', { name: 'Create Skill Group' })).toBeVisible();

    await page.goto('/dashboard/skills/groups/1/edit');
    await expect(page.getByRole('heading', { name: 'Edit Skill Group' })).toBeVisible();

    await page.goto('/dashboard/skills/items/create');
    await expect(page.getByRole('heading', { name: 'Create Skill Item' })).toBeVisible();

    await page.goto('/dashboard/skills/items/1/edit');
    await expect(page.getByRole('heading', { name: 'Edit Skill Item' })).toBeVisible();
  });
});
