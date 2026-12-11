const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const VoucherPage = require('../pages/VoucherPage');

function vch(world) {
  if (!world.voucherPage) {
    world.voucherPage = new VoucherPage(world.page);
  }
  return world.voucherPage;
}

const SUMMARY_CARDS = ['Total Voucher', 'Posted', 'Payment Voucher', 'Contra Voucher'];
const COLUMN_HEADERS = ['Voucher Id', 'Payment Type', 'Date', 'Narration', 'Amount', 'Status'];


When('the customer searches vouchers for {string}', async function (text) {
  await vch(this).searchInput.fill(text);
});

When('the customer chooses {string} rows per page in the voucher table', async function (size) {
  await vch(this).pageSizeSelect.selectOption(size);
});

When('the customer clicks Prev in the voucher table', async function () {
  await vch(this).prevButton.click();
});

When('the customer opens the voucher page directly', async function () {
  await vch(this).open();
});

Then('the Voucher heading and summary cards should be visible', async function () {
  await expect(vch(this).heading).toBeVisible();
  for (const card of SUMMARY_CARDS) {
    await expect(this.page.getByText(card, { exact: true }).first()).toBeVisible();
  }
});

Then('the voucher table should show the column headers', async function () {
  for (const header of COLUMN_HEADERS) {
    await expect(this.page.getByRole('columnheader', { name: new RegExp(header) }).first()).toBeVisible();
  }
});

Then('the voucher table should show at least one voucher id', async function () {
  await expect(vch(this).voucherIds.first()).toBeVisible({ timeout: 10000 });
});

Then('the voucher amounts should be shown in rupees', async function () {
  const amounts = await this.page.locator('table tbody tr td:nth-child(5)').allTextContents();
  expect(amounts.length).toBeGreaterThan(0);
  for (const amount of amounts) {
    expect(amount.trim()).toMatch(/^₹[\d,]+\.\d{2}$/);
  }
});

Then('the first voucher status should be {string}', async function (status) {
  await expect(this.page.locator('table tbody tr td:nth-child(6)').first()).toContainText(status);
});

Then('the voucher table should show voucher id {string}', async function (id) {
  await expect(
    vch(this).voucherIds.filter({ hasText: new RegExp(`^${id}$`) }).first()
  ).toBeVisible({ timeout: 10000 });
});

Then('the voucher table should show no voucher ids', async function () {
  await expect(vch(this).voucherIds).toHaveCount(0);
});

Then('the voucher table should show at most {int} rows', async function (max) {
  const count = await vch(this).rows.count();
  expect(count).toBeGreaterThan(0);
  expect(count).toBeLessThanOrEqual(max);
});

Then('the voucher page size options should be 5, 10, 20 and 50', async function () {
  const options = await vch(this).pageSizeSelect.locator('option').allTextContents();
  for (const label of ['Show 5', 'Show 10', 'Show 20', 'Show 50']) {
    expect(options).toContain(label);
  }
});

Then('the voucher pagination should show a page count', async function () {
  await expect(vch(this).pageInfo).toBeVisible();
});

Then('the voucher Prev button should be disabled', async function () {
  await expect(vch(this).prevButton).toBeDisabled();
});

When('the customer searches vouchers for the first voucher id', async function () {
  const firstId = (await vch(this).voucherIds.first().textContent()).trim();
  this.searchedVoucherId = firstId;
  await vch(this).searchInput.fill(firstId);
  await vch(this).searchInput.press('Enter');
});

Then('the voucher table should show the searched voucher id', async function () {
  const id = this.searchedVoucherId;
  await expect(
    vch(this).voucherIds.filter({ hasText: new RegExp(`^${id}$`) }).first()
  ).toBeVisible({ timeout: 10000 });
});
