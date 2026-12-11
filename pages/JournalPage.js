class JournalPage {
  constructor(page) {
    this.page = page;

    this.heading = page.getByRole('heading', { name: 'Journal', exact: true });
    this.searchInput = page.getByPlaceholder('Search by journalId, type...', { exact: true });

    this.pageSizeSelect = page.locator('select').filter({
      has: page.locator('option[value="10"]'),
    });

    this.rows = page.locator('table tbody tr');
    this.journalIds = page.locator('table tbody td span', { hasText: /^JOUR_\d{6}$/ });
    this.pageInfo = page.getByText(/^Page \d+ of \d+$/);
    this.prevButton = page.getByRole('button', { name: 'Prev', exact: true });
    this.nextButton = page.getByRole('button', { name: 'Next', exact: true });
  }

  async open() {
    const baseUrl = process.env.BASE_URL || 'https://dkp8f948u7rd1.cloudfront.net';
    await this.page.goto(baseUrl + '/journal');
  }
}

module.exports = JournalPage;
