export class LoginPage {
  constructor(page) {
    this.page = page;
    this.phoneInput = page.getByTestId('login-phone-input');
    this.passwordInput = page.getByTestId('login-password-input');
    this.submitButton = page.getByTestId('login-submit-button');
  }

  async navigate() {
    await this.page.goto('/login');
  }

  async login(phone, password) {
    await this.phoneInput.fill(phone);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}
