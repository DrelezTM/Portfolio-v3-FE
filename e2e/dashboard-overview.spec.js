import { expect, test } from '@playwright/test';
import { seedAuthSession, setupMockApi } from './helpers/mockApi';

test.describe('Dashboard Overview', () => {
  test('displays all stat cards including Categories for admin', async ({ page }) => {
    await setupMockApi(page, { role: 'admin' });
    await seedAuthSession(page, 'admin');

    await page.goto('/dashboard');
    await expect(page.getByRole('heading', { name: /Welcome, Super Admin/i })).toBeVisible();

    for (const label of ['Articles', 'Categories', 'Comments', 'Projects', 'Journeys', 'Certificates', 'Skill Groups', 'Users']) {
      await expect(page.locator('main').getByText(label, { exact: true })).toBeVisible();
    }
  });
});
