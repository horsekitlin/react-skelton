export class RegisterPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Sign up', exact: true });
    this.firstNameInput = page.getByLabel('First Name');
    this.lastNameInput = page.getByLabel('Last Name');
    this.emailInput = page.locator('#outlined-adornment-email-register');
    this.passwordInput = page.locator('#outlined-adornment-password-register');
    this.togglePasswordButton = page.getByRole('button', { name: 'toggle password visibility' });
    this.termsCheckbox = page.getByRole('checkbox');
    this.submitButton = page.getByRole('button', { name: 'Sign up', exact: true });
    this.loginLink = page.getByRole('link', { name: 'Already have an account?' });
  }

  async navigate() {
    await this.page.goto('/register');
  }

  async fill({ email, password }) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }
}
