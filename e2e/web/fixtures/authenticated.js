import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage.js';
import { config } from '../../shared/config/env.js';

export const test = base.extend({
  authedPage: async ({ page }, use, testInfo) => {
    const { phone, password } = config.testAccount;
    testInfo.skip(!phone || !password, '未設定 TEST_PHONE / TEST_PASSWORD');

    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(phone, password);
    await expect(page).not.toHaveURL(/\/login/);
    await use(page);
  },
});

export { expect };
