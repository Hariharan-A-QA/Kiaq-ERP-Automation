class RegisterPage {
  constructor(page) {
    this.page = page;

    this.registerForm = page.locator('form').filter({
      has: page.getByRole('button', { name: 'Register', exact: true }),
    });

    this.companyNameInput = this.registerForm.getByPlaceholder('Enter company name', { exact: true });
    this.emailInput = this.registerForm.getByPlaceholder('Enter company email', { exact: true });
    this.mobileInput = this.registerForm.getByPlaceholder('Enter 10-digit mobile number', { exact: true });
    this.passwordInput = this.registerForm.getByPlaceholder('Enter password', { exact: true });
    this.confirmPasswordInput = this.registerForm.getByPlaceholder('Re-enter password', { exact: true });
    this.registerButton = this.registerForm.getByRole('button', { name: 'Register', exact: true });
    this.loginLink = page.getByRole('link', { name: 'Login', exact: true });
  }

  async open() {
    const baseUrl = process.env.BASE_URL || 'https://dkp8f948u7rd1.cloudfront.net';
    await this.page.goto(baseUrl + '/register');
    await this.companyNameInput.waitFor({ state: 'visible' });
  }

  async fillForm({ companyName, email, mobile, password, confirmPassword }) {
    await this.companyNameInput.fill(companyName);
    await this.emailInput.fill(email);
    await this.mobileInput.fill(mobile);
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(confirmPassword);
  }

  async submit() {
    await this.registerButton.click();
  }
}

module.exports = RegisterPage;
