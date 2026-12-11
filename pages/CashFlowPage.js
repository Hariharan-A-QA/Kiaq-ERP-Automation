class CashFlowPage {
  constructor(page) {
    this.page = page;

    this.heading = page.getByRole('heading', { name: 'Cash Flow Statement', exact: true });
    this.periodText = page.getByText('For the period', { exact: false });
    this.sidebarLink = page.locator('a[title="Cash Flow"]').first();
    this.chartTitle = page.getByText('Net Cash Statistic', { exact: true });
    this.chart = page.locator('.recharts-wrapper').first();

   
    this.periodSelect = page.locator('select').filter({
      has: page.locator('option[value="weekly"]'),
    });

    this.summaryCardLabels = ['Total Payment', 'Petty Cash'];
    this.sectionLabels = ['Operating Activities', 'Investing Activities', 'Financing Activities', 'Cash Position Summary'];
  }

  async open() {
    const baseUrl = process.env.BASE_URL || 'https://dkp8f948u7rd1.cloudfront.net';
    await this.page.goto(baseUrl + '/cashflow');
  }
}

module.exports = CashFlowPage;
