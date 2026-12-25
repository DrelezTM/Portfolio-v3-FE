import { expect, test } from '@playwright/test';
import { seedAuthSession, setupMockApi } from './helpers/mockApi';

test.describe('Tags Feature', () => {
  test('/tags and /tags/:slug show tags with related projects and journeys', async ({ page }) => {
    await setupMockApi(page);
    await page.goto('/tags');

    await expect(page.getByRole('heading', { name: 'Tags' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Laravel' })).toBeVisible();

    await page.getByRole('link', { name: /Laravel/i }).first().click();
    await expect(page).toHaveURL(/\/tags\/laravel$/);
    await expect(page.getByRole('heading', { name: /Related Projects/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Related Journeys/i })).toBeVisible();
    await expect(page.getByText('TaskFlow Workspace')).toBeVisible();
    await expect(page.getByText('Fullstack Web Developer Intern')).toBeVisible();
  });

  test('dashboard tags index and create for author, edit restricted to admin', async ({ page }) => {
    await setupMockApi(page, { role: 'author' });
    await seedAuthSession(page, 'author');

    await page.goto('/dashboard/tags');
    await expect(page.getByRole('heading', { name: 'Manage Tags' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Edit' })).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Delete' })).toHaveCount(0);

    await page.goto('/dashboard/tags/create');
    await expect(page.getByRole('heading', { name: 'Create Tag' })).toBeVisible();

    await page.goto('/dashboard/tags/1/edit');
    await expect(page).toHaveURL(/\/dashboard$/);

    await setupMockApi(page, { role: 'admin' });
    await seedAuthSession(page, 'admin');
    await page.goto('/dashboard/tags/1/edit');
    await expect(page.getByRole('heading', { name: 'Edit Tag' })).toBeVisible();
  });
});
