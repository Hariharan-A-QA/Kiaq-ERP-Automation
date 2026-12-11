const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const ChartOfAccountPage = require('../pages/ChartOfAccountPage');

function coa(world) {
  if (!world.chartOfAccountPage) {
    world.chartOfAccountPage = new ChartOfAccountPage(world.page);
  }
  return world.chartOfAccountPage;
}

const TEMPLATES = [
  { name: 'General Trading & Retail', count: '42 Accounts' },
  { name: 'Manufacturing', count: '58 Accounts' },
  { name: 'Professional Services', count: '31 Accounts' },
];



When('the customer searches the chart of accounts for {string}', async function (text) {
  await coa(this).searchInput.fill(text);
  await coa(this).searchInput.press('Enter');
});

When('the customer chooses {string} rows in the account table', async function (size) {
  await coa(this).pageSizeSelect.selectOption(size);
});

When('the customer clicks Next in the account table', async function () {
  await coa(this).nextButton.click();
});

When('the customer opens the Chart of Account page directly', async function () {
  await coa(this).open();
});



Then('the COA Templates heading and the three templates should be visible', async function () {
  await expect(coa(this).heading).toBeVisible();
  for (const template of TEMPLATES) {
    await expect(coa(this).templateName(template.name)).toBeVisible();
  }
  await expect(this.page.getByText('Applied', { exact: true })).toHaveCount(3);
});

Then('the template account counts should be shown', async function () {
  for (const template of TEMPLATES) {
    await expect(coa(this).accountCount(template.count)).toBeVisible();
  }
});

Then('the account table should show the Account Code, Account Type and Account Role headers', async function () {
  for (const header of ['Account Code', 'Account Type', 'Account Role']) {
    await expect(coa(this).columnHeader(header)).toBeVisible();
  }
});

Then('the account table should show code {string}', async function (code) {
  await expect(
    this.page.locator('table tbody td', { hasText: new RegExp(`^${code}$`) }).first()
  ).toBeVisible({ timeout: 10000 });
});

Then('the account table should show no account code rows', async function () {
  await expect(
    this.page.locator('table tbody td').filter({ hasText: /^\d{4}$/ })
  ).toHaveCount(0);
});

Then('the account table should show at most {int} rows', async function (max) {
  const count = await coa(this).rows.count();
  expect(count).toBeGreaterThan(0);
  expect(count).toBeLessThanOrEqual(max);
});

Then('the account table pagination should show page 2', async function () {
  await expect(this.page.getByText(/^Page 2 of \d+$/).first()).toBeVisible({ timeout: 10000 });
});

Then('the account table Prev button should be disabled', async function () {
  await expect(coa(this).prevButton).toBeDisabled();
});