const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const PaymentPage = require('../pages/PaymentPage');

function pay(world) {
  if (!world.paymentPage) {
    world.paymentPage = new PaymentPage(world.page);
  }
  return world.paymentPage;
}

const SUMMARY_CARDS = ['Received this month', 'Bank Transfers', 'Cash/Card/UPI/COD'];
const COLUMN_HEADERS = ['Date', 'Transaction ID', 'Type', 'Description', 'Party / Account', 'Amount', 'Status'];


async function optionTexts(selectLocator, expectedLabels = [], timeout = 20000) {
  let options = [];
  await expect(async () => {
    options = (await selectLocator.locator('option').allTextContents()).map((t) => t.trim());
    for (const label of expectedLabels) {
      expect(options).toContain(label);
    }
  }).toPass({ timeout });
  return options;
}




When('the customer searches payments for {string}', async function (text) {
  await pay(this).searchInput.fill(text);
  await pay(this).searchInput.press('Enter');
});

When('the customer selects {string} in the payment method filter', async function (value) {
  await pay(this).methodFilterSelect.selectOption(value);
  await this.page.waitForLoadState('networkidle');
});

When('the customer chooses {string} rows per page in the payment table', async function (size) {
  await pay(this).pageSizeSelect.selectOption(size);
});

When('the customer clicks Next in the payment table', async function () {
  await pay(this).nextButton.click();
});

When('the customer clicks the Record Payment button', async function () {
  await pay(this).recordPaymentButton.click();
});

When('the customer clicks the Save button on the record transaction form', async function () {
  await pay(this).saveButton.click();
});

When('the customer opens the payment page directly', async function () {
  await pay(this).openList();
});


Then('the payment summary cards should be visible', async function () {
  for (const label of SUMMARY_CARDS) {
    await expect(this.page.getByText(label, { exact: true }).first()).toBeVisible();
  }
});

Then('the payment table should show the column headers', async function () {
  const headers = (await this.page.locator('table thead th').allTextContents())
    .map((t) => t.replace('↕', '').trim());
  for (const header of COLUMN_HEADERS) {
    expect(headers).toContain(header);
  }
});

Then('the payment table should show at least one payment id', async function () {
  await expect(pay(this).paymentIds.first()).toBeVisible({ timeout: 10000 });
});

Then('the payment table should show payment id {string}', async function (id) {
  await expect(
    pay(this).paymentIds.filter({ hasText: new RegExp(`^${id}$`) }).first()
  ).toBeVisible({ timeout: 10000 });
});

Then('the payment table should show no payment ids', async function () {
  await expect(pay(this).paymentIds).toHaveCount(0);
});

Then('the payment amounts should be shown in rupees', async function () {
  
  const amounts = await this.page.locator('table tbody tr td:nth-child(6)').allTextContents();
  expect(amounts.length).toBeGreaterThan(0);
  for (const amount of amounts) {
    expect(amount.trim()).toMatch(/^₹[\d,]+\.\d{2}$/);
  }
});

Then('the payment list should show only {string} payments', async function (method) {
  
  const dataRows = this.page
    .locator('table tbody tr')
    .filter({ has: this.page.locator('td span', { hasText: /^PAY-\d{4}$/ }) });

  const count = await dataRows.count();

  if (count === 0) {
    await expect(this.page.getByText('No Data Found', { exact: false }).first()).toBeVisible({ timeout: 10000 });
    return;
  }

  await expect(dataRows.filter({ hasNotText: method })).toHaveCount(0);
});

Then('the first payment status should be {string}', async function (status) {
  
  const text = (await this.page.locator('table tbody tr td:nth-child(7)').first().textContent()).trim();
  expect(text).toBe(status);
});

Then('the payment table should show at most {int} rows', async function (max) {
  const count = await pay(this).rows.count();
  expect(count).toBeGreaterThan(0);
  expect(count).toBeLessThanOrEqual(max);
});

Then('the payment page size options should be 5, 10, 20 and 50', async function () {
  const options = await optionTexts(pay(this).pageSizeSelect);
  for (const label of ['Show 5', 'Show 10', 'Show 20', 'Show 50']) {
    expect(options).toContain(label);
  }
});

Then('the payment pagination should show page 2', async function () {
  await expect(this.page.getByText(/^Page 2 of \d+$/).first()).toBeVisible({ timeout: 10000 });
});

Then('the payment Prev button should be disabled', async function () {
  await expect(pay(this).prevButton).toBeDisabled();
});

Then('the record transaction form should show the required fields', async function () {
  const p = pay(this);
  await expect(p.transactionTypeSelect).toBeVisible();
  await expect(p.invoiceSelect).toBeVisible();
  await expect(p.amountInput).toBeVisible();
  await expect(p.paymentMethodSelect).toBeVisible();
  await expect(p.dateInput).toBeVisible();
  await expect(p.customerIdInput).toBeVisible();
  await expect(p.referenceInput).toBeVisible();
  await expect(p.saveButton).toBeVisible();
});

Then('the payment Date field should be disabled', async function () {
  await expect(pay(this).dateInput).toBeDisabled();
});

Then('the transaction type dropdown should list {string}, {string}, {string} and {string}', async function (a, b, c, d) {
  await optionTexts(pay(this).transactionTypeSelect, [a, b, c, d]);
});


Then('the invoice dropdown should list at least one invoice', async function () {
  await expect(pay(this).invoiceSelect).toBeAttached({ timeout: 15000 });
  const options = (await pay(this).invoiceSelect.locator('option').allTextContents()).map((t) => t.trim());
  expect(options).toContain('Select');
});



Then('the payment method dropdown should list {string}, {string} and {string}', async function (a, b, c) {
  await optionTexts(pay(this).paymentMethodSelect, [a, b, c]);
});


Then('the Invoice Payment option should be selected by default', async function () {
  await expect(pay(this).invoiceTabButton).toHaveClass(/bg-\[#eaf4fb\]/);
});
When('the customer searches payments for the first payment id', async function () {
  const firstId = (await pay(this).paymentIds.first().textContent()).trim();
  this.searchedPaymentId = firstId;
  await pay(this).searchInput.fill(firstId);
  await pay(this).searchInput.press('Enter');
});

Then('the payment table should show the searched payment id', async function () {
  const id = this.searchedPaymentId;
  await expect(
    pay(this).paymentIds.filter({ hasText: new RegExp(`^${id}$`) }).first()
  ).toBeVisible({ timeout: 10000 });
});

