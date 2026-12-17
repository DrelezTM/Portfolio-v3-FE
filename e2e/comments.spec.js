import { expect, test } from '@playwright/test';
import { seedAuthSession, setupMockApi } from './helpers/mockApi';

test.describe('Comments Dashboard Feature', () => {
  test('renders comments moderation page', async ({ page }) => {
    await setupMockApi(page, { role: 'admin' });
    await seedAuthSession(page, 'admin');

    await page.goto('/dashboard/comments');
    await expect(page.getByRole('heading', { name: 'Manage Comments' })).toBeVisible();
    await expect(page.getByText('Rafi Pratama')).toBeVisible();
  });
});
