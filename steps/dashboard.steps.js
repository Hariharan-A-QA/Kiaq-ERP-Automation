const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const CustomerLoginPage = require('../pages/CustomerLoginPage');
const DashboardPage = require('../pages/DashboardPage');

function dash(world) {
  if (!world.dashboardPage) {
    world.dashboardPage = new DashboardPage(world.page);
  }
  return world.dashboardPage;
}

Given('the customer is logged in to the ERP dashboard', async function () {
  const login = new CustomerLoginPage(this.page);
  await login.open();
  await login.login(process.env.VALID_EMAIL, process.env.VALID_PASSWORD);
  await expect(this.page).toHaveURL((url) => url.pathname.includes('dashboard'), { timeout: 20000 });
  await expect(dash(this).greeting).toBeVisible();
});


When('the customer opens the dashboard page', async function () {
  await dash(this).open();
});

When('the customer clicks the Logout button', async function () {
  await dash(this).logoutButton.click();
});

When('the customer clicks the Next button', async function () {
  await dash(this).nextButton.click();
});

When('the customer clicks the Prev button', async function () {
  await dash(this).prevButton.click();
});

When('the customer notes the number of transaction rows', async function () {
  this.rowsBefore = await dash(this).transactionRows.count();
});

When('the customer selects {string} rows per page', async function (size) {
  await dash(this).pageSizeSelect.selectOption(size);
});

When('the customer opens the Select Date Range panel', async function () {
  await dash(this).dateRangeButton.click();
});

When('the customer enters {string} as the From date', async function (date) {
  await dash(this).fromDateInput.fill(date);
});

When('the customer clicks the Clear button', async function () {
  await dash(this).clearButton.click();
});

When('the customer clicks the Done button', async function () {
  await dash(this).doneButton.click();
});

When('the customer types {string} in the dashboard search box', async function (text) {
  await dash(this).searchInput.fill(text);
});

When('the customer clicks the sidebar link {string}', async function (name) {
  await dash(this).sidebarLink(name).click();
});

When('the customer clicks the Quick Access button {string}', async function (name) {
  await dash(this).quickAccessButton(name).click();
});


Then('the dashboard greeting should be visible', async function () {
  await expect(dash(this).greeting).toBeVisible();
  await expect(dash(this).greeting).toContainText('Hey');
});

Then('the summary cards should be visible', async function () {
  const cards = ['Total Revenue', 'Receivables', 'Payment Received', 'Net Profit'];
  for (const card of cards) {
    await expect(this.page.getByText(card, { exact: true }).first()).toBeVisible();
  }
});

Then('the AI banner should be visible', async function () {
  await expect(this.page.getByRole('heading', { name: 'Quick Analyze with AI', exact: true })).toBeVisible();
  await expect(this.page.getByRole('button', { name: 'Start Insight' })).toBeVisible();
});

Then('the dashboard sections should be visible', async function () {
  const sections = ['Ledger', 'Revenue By Module', 'AI Insights', 'Recent Transactions', 'Recent Activity'];
  for (const section of sections) {
    await expect(this.page.getByRole('heading', { name: section, exact: true })).toBeVisible();
  }
});

Then('the Recent Transactions table should show at least one row', async function () {
  await expect(dash(this).transactionRows.first()).toBeVisible();
});

Then('the Recent Transactions table should show at most {int} rows', async function (max) {
  const count = await dash(this).transactionRows.count();
  expect(count).toBeGreaterThan(0);
  expect(count).toBeLessThanOrEqual(max);
});

Then('the number of transaction rows should not be lower than before', async function () {
  const count = await dash(this).transactionRows.count();
  expect(count).toBeGreaterThanOrEqual(this.rowsBefore);
});

Then('the pagination should show {string}', async function (text) {
  
  const pageNumber = text.match(/Page\s+(\d+)/)[1];
  await expect(
    this.page.getByText(new RegExp(`^\\s*Page\\s+${pageNumber}\\s+of\\s+\\d+\\s*$`)).first()
  ).toBeVisible({ timeout: 10000 });
});

Then('the Prev button should be disabled', async function () {
  await expect(dash(this).prevButton).toBeDisabled();
});

Then('the date range panel should show From, To, Clear and Done', async function () {
  await expect(dash(this).fromDateInput).toBeVisible();
  await expect(dash(this).toDateInput).toBeVisible();
  await expect(dash(this).clearButton).toBeVisible();
  await expect(dash(this).doneButton).toBeVisible();
});

Then('the From date field should be empty', async function () {
  await expect(dash(this).fromDateInput).toHaveValue('');
});

Then('the dashboard search box should contain {string}', async function (text) {
  await expect(dash(this).searchInput).toHaveValue(text);
});

Then('the date range panel should stay open', async function () {
  await expect(dash(this).fromDateInput).toBeVisible();
});

Then('the Quick Access button {string} should be visible', async function (name) {
  await expect(dash(this).quickAccessButton(name).first()).toBeVisible();
});

Then('the URL path should contain {string}', async function (path) {
  await expect(this.page).toHaveURL((url) => url.pathname.includes(path), { timeout: 15000 });
});
