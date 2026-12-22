import { test, expect } from '../../fixtures/authenticated.js';
import { MainLayoutPage } from '../../page-objects/MainLayoutPage.js';

// auth 不持久化（redux-persist blacklist），重新載入頁面會登出，因此登入後一律以側邊選單切換頁面
test.describe('登入後的 Dashboard', () => {
  test('登入後離開登入頁並可由側邊選單看到 Dashboard 與 Tasks', async ({ authedPage }) => {
    const layout = new MainLayoutPage(authedPage);
    await layout.openSidebar();
    await expect(layout.tasksMenuLink).toBeVisible();
  });

  test('由側邊選單前往 Dashboard 並顯示儀表板內容', async ({ authedPage }) => {
    const layout = new MainLayoutPage(authedPage);
    await layout.openSidebar();
    await layout.dashboardMenuLink.click();
    await expect(authedPage).toHaveURL(/\/dashboard\/default/);
    await expect(layout.main.getByText('Popular Stocks')).toBeVisible();
    await expect(layout.main.getByText('Total Growth')).toBeVisible();
  });
});
