class VoucherPage {
  constructor(page) {
    this.page = page;

    this.heading = page.getByRole('heading', { name: 'Voucher', exact: true });
    this.searchInput = page.getByPlaceholder(/Search by Voucher Id/);

    this.pageSizeSelect = page.locator('select').filter({
      has: page.locator('option[value="10"]'),
    });

    this.rows = page.locator('table tbody tr');
    this.voucherIds = page.locator('table tbody td span', { hasText: /^VCH-\d{6}$/ });
    this.pageInfo = page.getByText(/^Page \d+ of \d+$/);
    this.prevButton = page.getByRole('button', { name: 'Prev', exact: true });
    this.nextButton = page.getByRole('button', { name: 'Next', exact: true });
  }

  async open() {
    const baseUrl = process.env.BASE_URL || 'https://dkp8f948u7rd1.cloudfront.net';
    await this.page.goto(baseUrl + '/voucher');
  }
}

module.exports = VoucherPage;
