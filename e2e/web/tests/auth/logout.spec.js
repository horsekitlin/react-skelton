import { test, expect } from '../../fixtures/authenticated.js';
import { LoginPage } from '../../page-objects/LoginPage.js';
import { MainLayoutPage } from '../../page-objects/MainLayoutPage.js';

test.describe('登出流程', () => {
  test('登出後導向登入頁', async ({ authedPage }) => {
    await new MainLayoutPage(authedPage).logout();
    await expect(authedPage).toHaveURL(/\/login/);
    await expect(new LoginPage(authedPage).submitButton).toBeVisible();
  });
});
