const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const OrganizationPage = require('../pages/OrganizationPage');

function org(world) {
  if (!world.organizationPage) {
    world.organizationPage = new OrganizationPage(world.page);
  }
  return world.organizationPage;
}

When('the customer clicks the Edit button', async function () {
  await org(this).editButton.click();
});

When('the customer enters {string} as the company email', async function (email) {
  await org(this).companyEmailInput.fill(email);
});

When('the customer clears the Company Name field', async function () {
  await org(this).companyNameInput.fill('');
});

When('the customer clicks the Save Details button', async function () {
  await org(this).saveButton.click();
});

When('the customer opens the organization page directly', async function () {
  await org(this).open();
});

Then('the organization summary cards should be visible', async function () {
  for (const label of ['Total Branch', 'Total Employees', 'Total Departments']) {
    await expect(org(this).summaryCard(label)).toBeVisible();
  }
});

Then('the company profile should show {string}, {string} and {string}', async function (a, b, c) {
  for (const label of [a, b, c]) {
    await expect(org(this).profileLabel(label)).toBeVisible();
  }
});

Then('the Edit Company Profile heading should be visible', async function () {
  await expect(org(this).editHeading).toBeVisible({ timeout: 15000 });
});

Then('the Company Name field should not be empty', async function () {
 
  const dialog = this.page
    .getByText('Edit Company Profile', { exact: true })
    .locator('xpath=ancestor::div[.//input][1]');

  await expect(dialog).toBeVisible({ timeout: 15000 });

  const field = dialog.locator('input[type="text"], input:not([type])').first();

  await expect(async () => {
    const value = ((await field.inputValue()) || '').trim();
    expect(value.length, 'Company Name input is empty').toBeGreaterThan(0);
  }).toPass({ timeout: 15000 });
});



Then('the Business Type dropdown should list the standard business types', async function () {
  const options = await org(this).businessTypeSelect.locator('option').allTextContents();
  for (const type of ['RETAIL', 'TRADING', 'SERVICES', 'MANUFACTURING', 'RESTAURANT']) {
    expect(options).toContain(type);
  }
});

  