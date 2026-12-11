const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const CashFlowPage = require('../pages/CashFlowPage');

function cf(world) {
  if (!world.cashFlowPage) {
    world.cashFlowPage = new CashFlowPage(world.page);
  }
  return world.cashFlowPage;
}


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



When('the customer opens the Cash Flow page from the sidebar', async function () {
  await cf(this).sidebarLink.click();
});

When('the customer opens the cash flow page directly', async function () {
  await cf(this).open();
});

When('the customer selects {string} in the cash flow period dropdown', async function (value) {
  await cf(this).periodSelect.selectOption(value);
});



Then('the Cash Flow page should open', async function () {
  await expect(this.page).toHaveURL((url) => url.pathname.includes('/cashflow'), { timeout: 15000 });
});

Then('the Cash Flow heading should be visible', async function () {
  await expect(cf(this).heading).toBeVisible({ timeout: 15000 });
});

Then('the Cash Flow period should be shown', async function () {
  await expect(cf(this).periodText.first()).toBeVisible({ timeout: 15000 });
});

Then('the Cash Flow summary cards should be visible', async function () {
  for (const label of cf(this).summaryCardLabels) {
    await expect(this.page.getByText(label, { exact: true }).first()).toBeVisible({ timeout: 15000 });
  }
});

Then('the Net Cash Statistic chart should be shown', async function () {
  await expect(cf(this).chartTitle).toBeVisible({ timeout: 15000 });
  await expect(cf(this).chart).toBeAttached({ timeout: 15000 });
});

Then('the Cash Flow section {string} should be shown', async function (name) {
 
  await expect(this.page.getByText(name, { exact: true }).first()).toBeAttached({ timeout: 15000 });
});

Then('the cash flow period dropdown should list {string}, {string} and {string}', async function (a, b, c) {
  await optionTexts(cf(this).periodSelect, [a, b, c]);
});

Then('the cash flow period dropdown should show {string}', async function (value) {
  await expect(cf(this).periodSelect).toHaveValue(value, { timeout: 10000 });
});

Then('the Profit and Loss page should open from Cash Flow', async function () {
  await expect(this.page).toHaveURL((url) => url.pathname.includes('/profit_and_loss'), { timeout: 15000 });
});
