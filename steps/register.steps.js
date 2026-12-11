const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const RegisterPage = require('../pages/RegisterPage');

function registerPage(world) {
  if (!world.registerPage) {
    world.registerPage = new RegisterPage(world.page);
  }
  return world.registerPage;
}
function uniqueEmail() {
  return `qa_${Date.now()}@example.com`;
}

Given('the user is on the register page', async function () {
  await registerPage(this).open();
});

When('the user fills in valid registration details', async function () {
  await registerPage(this).fillForm({
    companyName: 'QA Test Company',
    email: uniqueEmail(),
    mobile: '9876543210',
    password: 'Test@1234',
    confirmPassword: 'Test@1234',
  });
});

When(
  'the user fills in registration details with company {string}, email {string}, mobile {string}, password {string} and confirm password {string}',
  async function (company, email, mobile, password, confirm) {
    await registerPage(this).fillForm({
      companyName: company,
      email: email,
      mobile: mobile,
      password: password,
      confirmPassword: confirm,
    });
  }
);

When('the user clicks the Register button', async function () {
  await registerPage(this).submit();
});

When('the user clicks the Login link', async function () {
  await registerPage(this).loginLink.click();
});

Then('the user should leave the register page', async function () {
  await expect(this.page).not.toHaveURL(/\/register/, { timeout: 15000 });
});

Then('the user should remain on the register page', async function () {
  await expect(this.page).toHaveURL(/\/register/);
  await expect(registerPage(this).registerButton).toBeVisible();
});

Then('the customer should be on the login page', async function () {
    await expect(this.page).toHaveURL(/\/login/, {timeout: 15000});

});
