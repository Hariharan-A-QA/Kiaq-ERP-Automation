const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const BALANCE_SHEET_URL = (process.env.BASE_URL || 'https://dkp8f948u7rd1.cloudfront.net') + '/balance_sheet';


function exactText(label) {
  return new RegExp('^\\s*' + label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*$');
}


function rowOnPage(world, label) {
  return world.page
    .locator('span.min-w-0', { hasText: exactText(label) })
    .first()
    .locator('xpath=..');
}


function summaryCard(world) {
  return world.page
    .locator('div.overflow-hidden', { has: world.page.getByText('Balance Summary', { exact: true }) })
    .first();
}


function summaryRow(world, label) {
  return summaryCard(world)
    .locator('span.min-w-0', { hasText: exactText(label) })
    .first()
    .locator('xpath=..');
}


async function amountOf(world, label) {
  const row = rowOnPage(world, label);
  await expect(row).toBeVisible({ timeout: 10000 });
  return (await row.locator('span.tabular-nums').first().textContent()).trim();
}


async function summaryAmountOf(world, label) {
  const row = summaryRow(world, label);
  await expect(row).toBeVisible({ timeout: 10000 });
  return (await row.locator('span.tabular-nums').first().textContent()).trim();
}


function toNumber(text) {
  return Number(text.replace(/[₹,\s]/g, ''));
}



When('the customer opens the balance sheet page directly', async function () {
  await this.page.goto(BALANCE_SHEET_URL);
});



Then('the balance sheet as-of date should be shown', async function () {
  await expect(
    this.page.locator('p', { hasText: /As of \d{4}-\d{2}-\d{2}/ }).first()
  ).toBeVisible({ timeout: 10000 });
});

Then('the balance sheet Export button should be visible', async function () {
  await expect(this.page.getByRole('button', { name: 'Export', exact: true })).toBeVisible();
});

Then('the section {string} should be shown', async function (name) {
  await expect(this.page.getByText(name, { exact: true }).first()).toBeVisible({ timeout: 10000 });
});

Then('the rows {string}, {string} and {string} should be shown with rupee amounts', async function (a, b, c) {
  for (const label of [a, b, c]) {
    const text = await amountOf(this, label);
    expect(text).toMatch(/^₹[\d,]+\.\d{2}$/);
  }
});

Then('the row {string} should be shown with a rupee amount', async function (label) {
  const text = await amountOf(this, label);
  expect(text).toMatch(/^₹[\d,]+\.\d{2}$/);
});

Then('the Balance Summary Total Assets should equal Total Liabilities and Equity', async function () {
  const assets = toNumber(await summaryAmountOf(this, 'Total Assets'));
  const liabEq = toNumber(await summaryAmountOf(this, 'Total Liabilities & Equity'));
  expect(assets).toBe(liabEq);
});

Then('the Balance Summary difference should be {string}', async function (value) {
  const text = await summaryAmountOf(this, 'Difference');
  expect(text).toBe(value);
});

Then('the balance status should be {string}', async function (status) {
  await expect(this.page.getByText(status, { exact: true }).first()).toBeVisible({ timeout: 10000 });
});