import { test, expect } from '../../fixtures/authenticated.js';
import { MainLayoutPage } from '../../page-objects/MainLayoutPage.js';

test.describe('主版型功能', () => {
  test('側邊選單預設收合，可切換展開與收合', async ({ authedPage }) => {
    const layout = new MainLayoutPage(authedPage);
    await expect(layout.dashboardMenuLink).toBeHidden();
    await layout.sidebarToggle.click();
    await expect(layout.dashboardMenuLink).toBeVisible();
    await layout.sidebarToggle.click();
    await expect(layout.dashboardMenuLink).toBeHidden();
  });

  test('搜尋欄可輸入文字', async ({ authedPage }) => {
    const layout = new MainLayoutPage(authedPage);
    await layout.searchInput.fill('e2e');
    await expect(layout.searchInput).toHaveValue('e2e');
  });

  test('通知選單可開啟', async ({ authedPage }) => {
    const layout = new MainLayoutPage(authedPage);
    await layout.notificationButton.click();
    await expect(layout.notificationAllRead).toBeVisible();
    await expect(layout.notificationViewAll).toBeVisible();
  });

  test('個人選單顯示項目並可切換開關', async ({ authedPage }) => {
    const layout = new MainLayoutPage(authedPage);
    await layout.profileChip.click();
    await expect(layout.accountSettingsItem).toBeVisible();
    await expect(layout.socialProfileItem).toBeVisible();
    await expect(layout.logoutItem).toBeVisible();

    await expect(layout.dndSwitch).toBeChecked();
    await layout.dndSwitch.click();
    await expect(layout.dndSwitch).not.toBeChecked();

    await expect(layout.notificationSwitch).not.toBeChecked();
    await layout.notificationSwitch.click();
    await expect(layout.notificationSwitch).toBeChecked();
  });

  test('主題客製化面板可開啟並操作', async ({ authedPage }) => {
    const layout = new MainLayoutPage(authedPage);
    await layout.customizeButton.click();
    await expect(layout.fontFamilyTitle).toBeVisible();
    await expect(layout.borderRadiusTitle).toBeVisible();

    await authedPage.getByRole('radio', { name: 'Poppins' }).check();
    await expect(authedPage.getByRole('radio', { name: 'Poppins' })).toBeChecked();

    await expect(layout.borderRadiusSlider).toHaveValue('12');
    await layout.borderRadiusSlider.press('ArrowRight');
    await expect(layout.borderRadiusSlider).toHaveValue('14');

    await authedPage.keyboard.press('Escape');
    await expect(layout.fontFamilyTitle).toBeHidden();
  });
});
