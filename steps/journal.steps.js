const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const JournalPage = require('../pages/JournalPage');

function jrn(world) {
  if (!world.journalPage) {
    world.journalPage = new JournalPage(world.page);
  }
  return world.journalPage;
}

const TOTAL_CARDS = ['Total Credit', 'Total Debit'];
const COLUMN_HEADERS = ['Journal ID', 'Journal Date', 'Voucher ID', 'Accounts', 'Debit', 'Credit', 'Type'];


When('the customer searches journals for {string}', async function (text) {
  await jrn(this).searchInput.fill(text);
});

When('the customer chooses {string} rows per page in the journal table', async function (size) {
  await jrn(this).pageSizeSelect.selectOption(size);
});

When('the customer opens the journal page directly', async function () {
  await jrn(this).open();
});


Then('the Journal heading and total cards should be visible', async function () {
  await expect(jrn(this).heading).toBeVisible();
  for (const card of TOTAL_CARDS) {
    await expect(this.page.getByText(card, { exact: true }).first()).toBeVisible();
  }
});

Then('the journal table should show the column headers', async function () {
  for (const header of COLUMN_HEADERS) {
    await expect(this.page.getByRole('columnheader', { name: new RegExp(header) }).first()).toBeVisible();
  }
});

Then('the journal table should show at least one journal id', async function () {
  await expect(jrn(this).journalIds.first()).toBeVisible({ timeout: 10000 });
});

Then('the first journal type should be {string}', async function (type) {
  await expect(this.page.locator('table tbody tr td:nth-child(7)').first()).toContainText(type);
});

Then('the journal table should show journal id {string}', async function (id) {
  await expect(
    jrn(this).journalIds.filter({ hasText: new RegExp(`^${id}$`) }).first()
  ).toBeVisible({ timeout: 10000 });
});

Then('the journal table should show no journal ids', async function () {
  await expect(jrn(this).journalIds).toHaveCount(0);
});

Then('the journal table should show at most {int} rows', async function (max) {
  const count = await jrn(this).rows.count();
  expect(count).toBeGreaterThan(0);
  expect(count).toBeLessThanOrEqual(max);
});

Then('the journal page size options should be 5, 10, 20 and 50', async function () {
  const options = await jrn(this).pageSizeSelect.locator('option').allTextContents();
  for (const label of ['Show 5', 'Show 10', 'Show 20', 'Show 50']) {
    expect(options).toContain(label);
  }
});

Then('the journal pagination should show a page count', async function () {
  await expect(jrn(this).pageInfo).toBeVisible();
});

Then('the journal Prev button should be disabled', async function () {
  await expect(jrn(this).prevButton).toBeDisabled();
});

When('the customer searches journals for the first journal id', async function () {
  const firstId = (await jrn(this).journalIds.first().textContent()).trim();
  this.searchedJournalId = firstId;
  await jrn(this).searchInput.fill(firstId);
  await jrn(this).searchInput.press('Enter');
});

Then('the journal table should show the searched journal id', async function () {
  const id = this.searchedJournalId;
  await expect(
    jrn(this).journalIds.filter({ hasText: new RegExp(`^${id}$`) }).first()
  ).toBeVisible({ timeout: 10000 });
});
