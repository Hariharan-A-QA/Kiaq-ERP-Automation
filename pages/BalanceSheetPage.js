class BalanceSheetPage {
  constructor(page) {
    this.page = page;

    this.heading = page.getByRole('heading', { name: 'Balance Sheet', exact: true });
    this.asOfText = page.getByText(/^As of \d{4}-\d{2}-\d{2}$/);
    this.exportButton = page.getByRole('button', { name: 'Export', exact: true });
    this.balanceStatus = page.getByText('Balanced', { exact: true });
       
    this.sectionHeaders = page.locator('div.bg-\\[\\#cfe0f5\\]');
  }

  rowByLabel(label) {
    return this.page.locator('div.grid', {
      has: this.page.locator('span.min-w-0', { hasText: new RegExp(`^\\s*${label}\\s*$`) }),
    }).first();
  }

  async open() {
    const baseUrl = process.env.BASE_URL || 'https://dkp8f948u7rd1.cloudfront.net';
    await this.page.goto(baseUrl + '/balance_sheet');
  }
}

module.exports = BalanceSheetPage;
