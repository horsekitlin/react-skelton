import { test, expect } from '@playwright/test';
import { LoginPage } from '../../page-objects/LoginPage.js';

test.describe('未登入的路由守衛', () => {
  const protectedPaths = ['/', '/dashboard/default', '/tasks', '/sample-page'];

  for (const path of protectedPaths) {
    test(`未登入造訪 ${path} 會導向登入頁`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveURL(/\/login/);
      await expect(new LoginPage(page).submitButton).toBeVisible();
    });
  }
});
