class ProfitLossPage {
  constructor(page) {
    this.page = page;

    this.heading = page.getByRole('heading', { name: 'Profit & Loss', exact: true });
    this.periodText = page.getByText('For the period', { exact: false });
    this.sidebarLink = page.locator('a[title="Profit & Loss"]').first();
    this.summaryCardLabels = ['Total Revenue', 'Gross Profit', 'Net Profit', 'Expense Ratio'];
    this.sectionLabels = ['Revenue', 'Cost of Goods Sold', 'Operating Profit', 'Net Profit'];
  }

  async open() {
    const baseUrl = process.env.BASE_URL || 'https://dkp8f948u7rd1.cloudfront.net';
    await this.page.goto(baseUrl + '/profit_and_loss');
  }
}

module.exports = ProfitLossPage;
