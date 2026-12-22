import { test, expect } from '@playwright/test';
import { RegisterPage } from '../../page-objects/RegisterPage.js';
import { LoginPage } from '../../page-objects/LoginPage.js';

test.describe('註冊流程', () => {
  test('顯示註冊頁面', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.navigate();
    await expect(page).toHaveURL(/\/register/);
    await expect(registerPage.heading).toBeVisible();
    await expect(registerPage.firstNameInput).toBeVisible();
    await expect(registerPage.lastNameInput).toBeVisible();
    await expect(registerPage.emailInput).toBeVisible();
    await expect(registerPage.passwordInput).toBeVisible();
    await expect(registerPage.submitButton).toBeVisible();
  });

  test('預設勾選同意條款', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.navigate();
    await expect(registerPage.termsCheckbox).toBeChecked();
  });

  test('必填欄位驗證', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.navigate();
    await registerPage.submitButton.click();
    await expect(page.getByText('Email is required')).toBeVisible();
    await expect(page.getByText('Password is required')).toBeVisible();
  });

  test('Email 格式驗證', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.navigate();
    await registerPage.fill({ email: 'invalid', password: 'somepassword' });
    await registerPage.submitButton.click();
    await expect(page.getByText('Must be a valid email')).toBeVisible();
  });

  test('切換密碼顯示與隱藏', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.navigate();
    await expect(registerPage.passwordInput).toHaveAttribute('type', 'password');
    await registerPage.togglePasswordButton.click();
    await expect(registerPage.passwordInput).toHaveAttribute('type', 'text');
    await registerPage.togglePasswordButton.click();
    await expect(registerPage.passwordInput).toHaveAttribute('type', 'password');
  });

  test('輸入有效資料送出後不顯示驗證錯誤', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.navigate();
    await registerPage.fill({ email: 'e2e-user@example.com', password: 'somepassword' });
    await registerPage.submitButton.click();
    await expect(registerPage.submitButton).toBeEnabled();
    await expect(page.getByText('Email is required')).toHaveCount(0);
    await expect(page.getByText('Must be a valid email')).toHaveCount(0);
    await expect(page.getByText('Password is required')).toHaveCount(0);
  });

  test('由註冊頁前往登入頁', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.navigate();
    await registerPage.loginLink.click();
    await expect(page).toHaveURL(/\/login/);
    await expect(new LoginPage(page).submitButton).toBeVisible();
  });

  test('由登入頁前往註冊頁', async ({ page }) => {
    await new LoginPage(page).navigate();
    await page.getByRole('link', { name: "Don't have an account?" }).click();
    await expect(page).toHaveURL(/\/register/);
    await expect(new RegisterPage(page).heading).toBeVisible();
  });
});
