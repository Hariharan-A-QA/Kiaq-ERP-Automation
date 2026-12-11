const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const InvoicePage = require('../pages/InvoicePage');

function inv(world) {
  if (!world.invoicePage) {
    world.invoicePage = new InvoicePage(world.page);
  }
  return world.invoicePage;
}

const LIST_HEADERS = ['Invoice ID', 'Customer', 'Issue Date', 'Due Date', 'Total', 'Balance', 'Status'];


When('the customer searches invoices for {string}', async function (text) {
  await inv(this).searchInput.fill(text);
  await inv(this).searchInput.press('Enter');
});

When('the customer chooses {string} rows per page in the invoice table', async function (size) {
  await inv(this).pageSizeSelect.selectOption(size);
});

When('the customer clicks Next in the invoice table', async function () {
  await inv(this).nextButton.click();
});

When('the customer clicks the Create Invoice button', async function () {
  await inv(this).createInvoiceButton.click();
});

When('the customer clicks the Create button on the invoice form', async function () {
  await inv(this).submitButton.click();
});

When('the customer clicks invoice id {string} in the invoice table', async function (id) {
  await this.page
    .locator('table tbody td span', { hasText: new RegExp(`^${id}$`) })
    .first()
    .click();
});

When('the customer opens the invoice page directly', async function () {
  await inv(this).openList();
});

When('the customer opens the create invoice page directly', async function () {
  await inv(this).openCreate();
});



Then('the heading {string} should be visible', async function (text) {
  await expect(this.page.getByRole('heading', { name: text, exact: true }).first()).toBeVisible({ timeout: 15000 });
});

Then('the cards {string}, {string} and {string} should be visible', async function (a, b, c) {
  for (const label of [a, b, c]) {
    await expect(this.page.getByText(label, { exact: true }).first()).toBeVisible();
  }
});

Then('the text {string} should be visible', async function (text) {
  await expect(this.page.getByText(text, { exact: true }).first()).toBeVisible({ timeout: 15000 });
});

Then('the invoice table should show the column headers', async function () {
  for (const header of LIST_HEADERS) {
    await expect(this.page.getByRole('columnheader', { name: new RegExp(header) }).first()).toBeVisible();
  }
});

Then('the invoice table should show at least one invoice id', async function () {
  await expect(inv(this).invoiceIds.first()).toBeVisible({ timeout: 10000 });
});

Then('the invoice table should show invoice id {string}', async function (id) {
  await expect(
    inv(this).invoiceIds.filter({ hasText: new RegExp(`^${id}$`) }).first()
  ).toBeVisible({ timeout: 10000 });
});

Then('the invoice table should show no invoice ids', async function () {
  await expect(inv(this).invoiceIds).toHaveCount(0);
});

Then('the invoice amounts should be shown in rupees', async function () {
  const amounts = await this.page
    .locator('table tbody tr td:nth-child(5), table tbody tr td:nth-child(6)')
    .allTextContents();
  expect(amounts.length).toBeGreaterThan(0);
  for (const amount of amounts) {
    expect(amount.trim()).toMatch(/^₹[\d,]+\.\d{2}$/);
  }
});

Then('the first invoice status should be one of {string}, {string} or {string}', async function (a, b, c) {
  const status = (await this.page.locator('table tbody tr td:nth-child(7)').first().textContent()).trim();
  expect([a, b, c]).toContain(status);
});

Then('the invoice table should show at most {int} rows', async function (max) {
  const count = await inv(this).rows.count();
  expect(count).toBeGreaterThan(0);
  expect(count).toBeLessThanOrEqual(max);
});

Then('the invoice pagination should show page 2', async function () {
  await expect(this.page.getByText(/^Page 2 of \d+$/).first()).toBeVisible({ timeout: 10000 });
});

Then('the invoice Prev button should be disabled', async function () {
  await expect(inv(this).prevButton).toBeDisabled();
});


Then('the period dropdown should list {string}, {string}, {string} and {string}', async function (a, b, c, d) {
 
  const select = inv(this).periodSelect;
  await expect(select).toBeAttached({ timeout: 15000 });

  const options = (await select.locator('option').allTextContents()).map((t) => t.trim());
  for (const label of [a, b, c, d]) {
    expect(options).toContain(label);
  }
});

Then('the create invoice form should show the required fields', async function () {
  const i = inv(this);
  await expect(i.branchSelect).toBeVisible();
  await expect(i.invoiceTypeInput).toBeVisible();
  await expect(i.customerInput).toBeVisible();
  await expect(i.issueDateInput).toBeVisible();
  await expect(i.dueDateInput).toBeVisible();
  await expect(i.currencyInput).toBeVisible();
  await expect(i.productIdInput).toBeVisible();
});

Then('the create invoice currency should be {string}', async function (value) {
  await expect(inv(this).currencyInput).toHaveValue(value);
});

Then('the create invoice issue date should be filled', async function () {
  await expect(inv(this).issueDateInput).not.toHaveValue('');
});

Then('the validation message {string} should be shown', async function (text) {
  await expect(this.page.getByText(text, { exact: true }).first()).toBeVisible({ timeout: 10000 });
});

When('the customer searches invoices for the first invoice id', async function () {
  const firstId = (await inv(this).invoiceIds.first().textContent()).trim();
  this.searchedInvoiceId = firstId;
  await inv(this).searchInput.fill(firstId);
  await inv(this).searchInput.press('Enter');
});

Then('the invoice table should show the searched invoice id', async function () {
  const id = this.searchedInvoiceId;
  await expect(
    inv(this).invoiceIds.filter({ hasText: new RegExp(`^${id}$`) }).first()
  ).toBeVisible({ timeout: 10000 });
});

When('the customer clicks the first invoice id in the invoice table', async function () {
  await inv(this).invoiceIds.first().click();
});
