import { test, expect } from '@playwright/test';
import { LoginPage } from '../../page-objects/LoginPage.js';

test.describe('登入流程', () => {
  test('顯示登入頁面', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.phoneInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.submitButton).toBeVisible();
  });

  test('手機號碼格式驗證', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.phoneInput.fill('invalid');
    await loginPage.passwordInput.fill('somepassword');
    await loginPage.submitButton.click();
    await expect(page.getByText('請輸入有效的手機號碼（8-20 位數字）')).toBeVisible();
  });

  test('必填欄位驗證', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.submitButton.click();
    await expect(page.getByText('手機號碼為必填')).toBeVisible();
    await expect(page.getByText('密碼為必填')).toBeVisible();
  });

  test('以有效帳號登入成功', async ({ page }) => {
    const phone = process.env.TEST_PHONE;
    const password = process.env.TEST_PASSWORD;
    test.skip(!phone || !password, '未設定 TEST_PHONE / TEST_PASSWORD');

    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(phone, password);
    await expect(page).not.toHaveURL(/\/login/);
  });
});
