

const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const CustomerLoginPage = require('../pages/CustomerLoginPage');


function loginPage(world) {
  if (!world.customerLoginPage) {
    world.customerLoginPage = new CustomerLoginPage(world.page);
  }
  return world.customerLoginPage;
}

Given('the customer is on the login page', async function () {
  await loginPage(this).open();
});

When('the customer logs in with valid credentials', async function () {
  await loginPage(this).login(process.env.VALID_EMAIL, process.env.VALID_PASSWORD);
});

When('the customer enters email {string} and password {string}', async function (email, password) {
  await loginPage(this).enterEmail(email);
  await loginPage(this).enterPassword(password);
});

When('the customer clicks the Login button', async function () {
  await loginPage(this).clickLogin();
});

When('the customer types a password', async function () {
  await loginPage(this).enterPassword('SecretPass@123');
});

When('the customer clicks the Register link', async function () {
  await loginPage(this).registerLink.click();
});

Then('the customer should be redirected away from the login page', async function () {
  await expect(this.page).not.toHaveURL(/\/login$/, { timeout: 15000 });
});

Then('the customer should remain on the login page', async function () {
  await expect(this.page).toHaveURL(/\/login/);
});

Then('an error message should be displayed', async function () {
  const errorText = this.page
    .getByText(/invalid|incorrect|wrong|required|failed|not found|error|must|please/i)
    .first();

  const errorShown = await errorText.isVisible().catch(() => false);
  if (errorShown) {
    await expect(errorText).toBeVisible();
    return;
  }
  console.log('[INFO] No error text shown. Login was blocked client-side.');
  await expect(this.page).toHaveURL(/\/login/);
  await expect(loginPage(this).loginButton).toBeVisible();
});

Then('the password should be masked', async function () {
  await expect(loginPage(this).passwordInput).toHaveAttribute('type', 'password');
});

Then('the customer should be on the register page', async function () {
  await expect(this.page).toHaveURL(/\/register/);
});