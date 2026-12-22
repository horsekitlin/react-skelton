import { test, expect } from '../../fixtures/authenticated.js';
import { LoginPage } from '../../page-objects/LoginPage.js';
import { MainLayoutPage } from '../../page-objects/MainLayoutPage.js';

test.describe('API 回應 401', () => {
  test('自動登出並導向登入頁', async ({ authedPage }) => {
    await authedPage.route(
      (url) => url.pathname.startsWith('/tasks'),
      (route) =>
        ['xhr', 'fetch'].includes(route.request().resourceType())
          ? route.fulfill({ status: 401, contentType: 'application/json', body: '{}' })
          : route.fallback(),
    );

    const layout = new MainLayoutPage(authedPage);
    await layout.openSidebar();
    await layout.tasksMenuLink.click();

    await expect(authedPage).toHaveURL(/\/login/);
    await expect(new LoginPage(authedPage).submitButton).toBeVisible();
  });
});
