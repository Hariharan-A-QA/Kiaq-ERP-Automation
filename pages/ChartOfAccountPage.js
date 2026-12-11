class ChartOfAccountPage {
  constructor(page) {
    this.page = page;

    this.heading = page.getByRole('heading', { name: 'COA Templates', exact: true });
    this.searchInput = page.getByPlaceholder('Search by account code, type...', { exact: true });

    this.pageSizeSelect = page.locator('select').filter({
      has: page.locator('option[value="10"]'),
    });

    this.rows = page.locator('table tbody tr');
    this.prevButton = page.getByRole('button', { name: 'Prev', exact: true });
    this.nextButton = page.getByRole('button', { name: 'Next', exact: true });
  }

  async open() {
    const baseUrl = process.env.BASE_URL || 'https://dkp8f948u7rd1.cloudfront.net';
    await this.page.goto(baseUrl + '/chart_of_account');
  }

  templateName(name) {
    return this.page.getByText(name, { exact: true });
  }

  accountCount(text) {
    return this.page.getByText(text, { exact: true });
  }

  columnHeader(name) {
    return this.page.getByRole('columnheader', { name: name });
  }
}

module.exports = ChartOfAccountPage;
