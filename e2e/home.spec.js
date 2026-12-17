import { expect, test } from '@playwright/test';
import { setupMockApi } from './helpers/mockApi';

test.describe('Home Page (/)', () => {
  test.beforeEach(async ({ page }) => {
    await setupMockApi(page);
  });

  test('renders all sections, hides empty skill groups, and expands projects & certificates', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: /Yazid Yusuf/i })).toBeVisible();

    await expect(page.locator('#skills')).toContainText('Laravel PHP');
    await expect(page.locator('#skills')).not.toContainText('Others');

    const projectsSection = page.locator('#projects');
    await expect(projectsSection).toContainText('TaskFlow Workspace');
    await expect(projectsSection).toContainText('GitHub BE');
    await expect(projectsSection).toContainText('GitHub FE');
    await expect(projectsSection).toContainText('Live Demo');
    await expect(projectsSection).not.toContainText('DevNotes Sync');

    await projectsSection.getByRole('button', { name: /View all projects \(4\)/i }).click();
    await expect(projectsSection).toContainText('DevNotes Sync');

    await expect(page.locator('#journey')).toContainText('Fullstack Web Developer Intern');
    await expect(page.locator('#journey')).toContainText('Politeknik Teknologi Nusantara');

    const certsSection = page.locator('#certificates');
    await expect(certsSection.getByRole('button', { name: /View all certificates \(7\)/i })).toBeVisible();
    await certsSection.getByRole('button', { name: 'Competition' }).click();
    await expect(certsSection).toContainText('Competition Award 1');
    await expect(certsSection).not.toContainText('Training Course 1');

    await expect(page.locator('#articles')).toContainText('Building Consistent Laravel APIs');
    await expect(page.locator('#articles').getByRole('link', { name: /View all articles/i })).toBeVisible();
  });
});
