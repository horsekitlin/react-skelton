import { test, expect } from '../../fixtures/authenticated.js';
import { MainLayoutPage } from '../../page-objects/MainLayoutPage.js';

test.describe('登入後的展示頁面', () => {
  test.beforeEach(async ({ authedPage }) => {
    await new MainLayoutPage(authedPage).openSidebar();
  });

  test('Typography 頁', async ({ authedPage }) => {
    const layout = new MainLayoutPage(authedPage);
    await layout.typographyMenuLink.click();
    await expect(authedPage).toHaveURL(/\/utils\/util-typography/);
    await expect(layout.main.getByText('Basic Typography', { exact: true })).toBeVisible();
  });

  test('Color 頁', async ({ authedPage }) => {
    const layout = new MainLayoutPage(authedPage);
    await layout.colorMenuLink.click();
    await expect(authedPage).toHaveURL(/\/utils\/util-color/);
    await expect(layout.main.getByText('Color Palette', { exact: true })).toBeVisible();
  });

  test('Shadow 頁', async ({ authedPage }) => {
    const layout = new MainLayoutPage(authedPage);
    await layout.shadowMenuLink.click();
    await expect(authedPage).toHaveURL(/\/utils\/util-shadow/);
    await expect(layout.main.getByText('Basic Shadow', { exact: true }).first()).toBeVisible();
  });

  test('Tabler Icons 頁', async ({ authedPage }) => {
    const layout = new MainLayoutPage(authedPage);
    await layout.iconsMenuGroup.click();
    await layout.tablerIconsMenuLink.click();
    await expect(authedPage).toHaveURL(/\/icons\/tabler-icons/);
    await expect(layout.main.getByText('Tabler Icons', { exact: true }).first()).toBeVisible();
  });

  test('Material Icons 頁', async ({ authedPage }) => {
    const layout = new MainLayoutPage(authedPage);
    await layout.iconsMenuGroup.click();
    await layout.materialIconsMenuLink.click();
    await expect(authedPage).toHaveURL(/\/icons\/material-icons/);
    await expect(layout.main.getByText('Material Icons', { exact: true }).first()).toBeVisible();
  });

  test('Sample Page', async ({ authedPage }) => {
    const layout = new MainLayoutPage(authedPage);
    await layout.samplePageMenuLink.click();
    await expect(authedPage).toHaveURL(/\/sample-page/);
    await expect(layout.main.getByText('Sample Card', { exact: true })).toBeVisible();
  });
});
