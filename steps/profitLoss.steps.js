const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const ProfitLossPage = require('../pages/ProfitLossPage');

function pl(world) {
  if (!world.profitLossPage) {
    world.profitLossPage = new ProfitLossPage(world.page);
  }
  return world.profitLossPage;
}



When('the customer opens the Profit and Loss page from the sidebar', async function () {
  await pl(this).sidebarLink.click();
});

When('the customer opens the profit and loss page directly', async function () {
  await pl(this).open();
});



Then('the Profit and Loss page should open', async function () {
  await expect(this.page).toHaveURL((url) => url.pathname.includes('/profit_and_loss'), { timeout: 15000 });
});

Then('the Profit and Loss heading should be visible', async function () {
  await expect(pl(this).heading).toBeVisible({ timeout: 15000 });
});

Then('the Profit and Loss period should be shown', async function () {
  await expect(pl(this).periodText.first()).toBeVisible({ timeout: 15000 });
});

Then('the Profit and Loss summary cards should be visible', async function () {
  for (const label of pl(this).summaryCardLabels) {
    await expect(this.page.getByText(label, { exact: true }).first()).toBeVisible({ timeout: 15000 });
  }
});

Then('the Profit and Loss section {string} should be shown', async function (name) {

  await expect(this.page.getByText(name, { exact: true }).first()).toBeAttached({ timeout: 15000 });
});

