const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const LedgerPage = require('../pages/LedgerPage');

function led(world) {
  if (!world.ledgerPage) {
    world.ledgerPage = new LedgerPage(world.page);
  }
  return world.ledgerPage;
}

const SUMMARY_CARDS = ['Assets', 'Liabilites', 'Equity', 'Revenue', 'Expenses'];
const COLUMN_HEADERS = ['Ledger Id', 'Date', 'Account Role', 'Description', 'Debit', 'Credit'];

When('the customer searches ledger entries for {string}', async function (text) {
  await led(this).searchInput.fill(text);
});

When('the customer selects {string} in the account role filter', async function (role) {
  await led(this).roleSelect.selectOption(role);
});

When('the customer chooses {string} rows per page in the ledger table', async function (size) {
  await led(this).pageSizeSelect.selectOption(size);
});

When('the customer opens the ledger page directly', async function () {
  await led(this).open();
});

Then('the Ledger heading and summary cards should be visible', async function () {
  await expect(led(this).heading).toBeVisible();
  for (const card of SUMMARY_CARDS) {
    await expect(this.page.getByText(card, { exact: true }).first()).toBeVisible();
  }
});

Then('the Monthly Credits and Debits chart should be visible', async function () {
  await expect(led(this).chartTitle).toBeVisible();
  await expect(this.page.locator('.recharts-wrapper').first()).toBeVisible();
});

Then('the chart legend should show {string} and {string}', async function (a, b) {
  await expect(led(this).chartLegend).toContainText(a);
  await expect(led(this).chartLegend).toContainText(b);
});

Then('the ledger table should show the column headers', async function () {
  for (const header of COLUMN_HEADERS) {
    await expect(this.page.getByRole('columnheader', { name: new RegExp(header) }).first()).toBeVisible();
  }
});

Then('the ledger table should show at least one ledger id', async function () {
  await expect(led(this).ledgerIds.first()).toBeVisible({ timeout: 10000 });
});

Then('the ledger amounts should be shown in rupees', async function () {
  const amounts = await this.page
    .locator('table tbody tr td:nth-child(5), table tbody tr td:nth-child(6)')
    .allTextContents();
  expect(amounts.length).toBeGreaterThan(0);
  for (const amount of amounts) {
    expect(amount.trim()).toMatch(/^₹[\d,]+\.\d{2}$/);
  }
});

Then('the ledger table should show ledger id {string}', async function (id) {
  await expect(
    led(this).ledgerIds.filter({ hasText: new RegExp(`^${id}$`) }).first()
  ).toBeVisible({ timeout: 10000 });
});

Then('the ledger table should show only {string} account roles', async function (role) {  
  await this.page.waitForLoadState('networkidle');
  const rows = this.page.locator('table tbody tr');
  const count = await rows.count();

  if (count === 0) {
    return;
  }

  const roles = (await this.page.locator('table tbody tr td:nth-child(3)').allTextContents())
    .map((t) => t.trim());

  for (const r of roles) {
    expect(r).toBe(role);
  }
});

Then('the ledger table should show no ledger ids', async function () {
  await expect(led(this).ledgerIds).toHaveCount(0);
});

Then('the ledger table should show at most {int} rows', async function (max) {
  const count = await led(this).rows.count();
  expect(count).toBeGreaterThan(0);
  expect(count).toBeLessThanOrEqual(max);
});

Then('the ledger page size options should be 5, 10, 20 and 50', async function () {
  const options = await led(this).pageSizeSelect.locator('option').allTextContents();
  for (const label of ['Show 5', 'Show 10', 'Show 20', 'Show 50']) {
    expect(options).toContain(label);
  }
});

Then('the ledger pagination should show a page count', async function () {
  await expect(led(this).pageInfo).toBeVisible();
});

Then('the ledger Prev button should be disabled', async function () {
  await expect(led(this).prevButton).toBeDisabled();
});
