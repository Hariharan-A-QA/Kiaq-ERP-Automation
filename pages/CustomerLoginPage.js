class CustomerLoginPage {
  constructor(page) {
    this.page = page;
    this.loginform = page.locator('form').filter({
      has: page.getByRole('button', {name: 'Login', exact: true}),
    });
    this.emailInput = this.loginform.getByPlaceholder('Enter email', { exact: true }).filter({visible: true});
    this.passwordInput = this.loginform.getByPlaceholder('Enter password', { exact: true }).filter({visible: true});
    this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
    this.registerLink = page.getByRole('link', { name: 'Register' });
    this.errorMessage = page.locator(
      '.Toastify__toast, [role="alert"], :text-matches("invalid|incorrect|wrong|required|failed|not found", "i")'

    ).filter({ visible: true});
  }

  async open() {
    const baseUrl = process.env.BASE_URL || 'https://dkp8f948u7rd1.cloudfront.net';
    await this.page.goto(baseUrl + '/login');
    await this.emailInput.waitFor({ state: 'visible' });
  }

  async enterEmail(email) {
    await this.emailInput.fill(email);
  }

  async enterPassword(password) {
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async login(email, password) {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLogin();
  }
}

module.exports = CustomerLoginPage;
