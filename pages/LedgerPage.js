class LedgerPage {
  constructor(page) {
    this.page = page;

    this.heading = page.getByRole('heading', { name: 'Ledger', exact: true });
    this.searchInput = page.getByPlaceholder(/Search by Ledger Id/);

   
    this.roleSelect = page.locator('select').filter({
      has: page.locator('option[value="BANK"]'),
    });

   
    this.pageSizeSelect = page.locator('select').filter({
      has: page.locator('option[value="10"]'),
    });

    this.rows = page.locator('table tbody tr');
    this.ledgerIds = page.locator('table tbody td span', { hasText: /^LED-\d{4}$/ });
    this.pageInfo = page.getByText(/^Page \d+ of \d+$/);
    this.prevButton = page.getByRole('button', { name: 'Prev', exact: true });
    this.nextButton = page.getByRole('button', { name: 'Next', exact: true });
    this.chartTitle = page.getByText('Monthly Credits & Debits', { exact: true });
    this.chartLegend = page.locator('.recharts-legend-wrapper');
  }

  async open() {
    const baseUrl = process.env.BASE_URL || 'https://dkp8f948u7rd1.cloudfront.net';
    await this.page.goto(baseUrl + '/ledger');
  }
}

module.exports = LedgerPage;
