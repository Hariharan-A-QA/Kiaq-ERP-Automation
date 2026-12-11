

require('dotenv').config({ path: require('path').resolve(__dirname, '..', '.env') });
const { Before, After, Status, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');
const CustomerLoginPage = require('../pages/CustomerLoginPage');

setDefaultTimeout(60 * 1000);

// A new browser for each scenario, so one scenario can't close the browser used by another
Before(async function () {
  this.browser = await chromium.launch({
    headless: process.env.HEADLESS !== 'false',
  });
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
  this.page.setDefaultTimeout(15000);
  this.customerLoginPage = new CustomerLoginPage(this.page);
});

After(async function ({ result }) {
  try {
    if (result && result.status === Status.FAILED && !this.page.isClosed()) {
      const screenshot = await this.page.screenshot({ fullPage: true });
      this.attach(screenshot, 'image/png');
    }
  } catch (e) {
    // The page was already closed, so there is nothing to capture
  }
  await this.browser.close().catch(() => {});
});
