import { expect, test } from '@playwright/test';
import { seedAuthSession, setupMockApi } from './helpers/mockApi';

test.describe('Articles Feature', () => {
  test('/articles lists published articles with search and opens detail', async ({ page }) => {
    await setupMockApi(page);
    await page.goto('/articles');

    await expect(page.getByRole('heading', { name: 'All Articles' })).toBeVisible();
    await expect(page.getByText('Building Consistent Laravel APIs')).toBeVisible();

    await page.getByPlaceholder('Search articles...').fill('Consistent');
    await page.getByRole('button', { name: 'Search', exact: true }).click();
    await expect(page.getByText('Building Consistent Laravel APIs')).toBeVisible();

    await page.getByRole('link', { name: /Read more/i }).first().click();
    await expect(page).toHaveURL(/\/articles\/building-consistent-laravel-apis$/);
  });

  test('/articles/:slug renders full-bleed hero, 3-column metadata, IDE code block, comment form, and latest articles', async ({ page }) => {
    await setupMockApi(page);
    await page.goto('/articles/building-consistent-laravel-apis');

    await expect(page.getByRole('heading', { name: 'Building Consistent Laravel APIs', level: 1 })).toBeVisible();
    await expect(page.getByText('Author', { exact: true })).toBeVisible();
    await expect(page.getByText('Published', { exact: true })).toBeVisible();
    await expect(page.getByText('Visitor', { exact: true })).toBeVisible();
    await expect(page.getByText('17 views')).toBeVisible();

    await expect(page.locator('.tiptap-codeblock-wrapper')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Copy' })).toBeVisible();

    await page.getByPlaceholder('Your name').fill('Tester');
    await page.getByPlaceholder('Your email').fill('tester@example.test');
    await page.getByPlaceholder('Write your comment...').fill('Nice tutorial!');
    await page.getByRole('button', { name: /Post Comment/i }).click();
    await expect(page.getByText(/awaiting moderation approval/i)).toBeVisible();

    await expect(page.getByRole('heading', { name: 'Latest Articles' })).toBeVisible();
    await expect(page.getByRole('link', { name: /View all articles/i })).toBeVisible();
  });

  test('dashboard articles index, create (with RichTextEditor, FileDropzone, SearchableSelect), and edit', async ({ page }) => {
    await setupMockApi(page, { role: 'admin' });
    await seedAuthSession(page, 'admin');

    await page.goto('/dashboard/articles');
    await expect(page.getByRole('heading', { name: 'Manage Articles' })).toBeVisible();

    await page.goto('/dashboard/articles/create');
    await expect(page.getByRole('heading', { name: 'Create Article' })).toBeVisible();
    await expect(page.locator('.tiptap-editor')).toBeVisible();
    await expect(page.getByText(/Drag & drop your file here/i)).toBeVisible();

    await page.getByRole('button', { name: /Select category/i }).click();
    await expect(page.getByPlaceholder('Search categories...')).toBeVisible();
    await expect(page.getByRole('link', { name: /Add Category/i })).toBeVisible();

    await page.goto('/dashboard/articles/1/edit');
    await expect(page.getByRole('heading', { name: 'Edit Article' })).toBeVisible();
  });
});
