class InvoicePage {
  constructor(page) {
    this.page = page;

    this.createInvoiceButton = page.getByRole('button', { name: 'Create Invoice', exact: true });
    this.searchInput = page.getByPlaceholder('Search by invoiceId, customer, status...', { exact: true });

    this.periodSelect = page.locator('select').filter({
      has: page.locator('option[value="May 2026"]'),
    });


    this.pageSizeSelect = page.locator('select').filter({
      has: page.locator('option[value="10"]'),
    });

    this.rows = page.locator('table tbody tr');
    this.invoiceIds = page.locator('table tbody td span', { hasText: /^INV-\d{4}$/ });
    this.pageInfo = page.getByText(/^Page \d+ of \d+$/);
    this.prevButton = page.getByRole('button', { name: 'Prev', exact: true });
    this.nextButton = page.getByRole('button', { name: 'Next', exact: true });
    
    this.branchSelect = page.locator('select[name="branchId"]');
    this.invoiceTypeInput = page.locator('input[name="invoiceType"]');
    this.exchangeRateInput = page.locator('input[name="exchangeRate"]');
    this.customerInput = page.locator('input[name="invoiceTo"]');
    this.issueDateInput = page.locator('input[name="invoiceDate"]');
    this.dueDateInput = page.locator('input[name="dueDate"]');
    this.currencyInput = page.locator('input[name="currency"]');
    this.productIdInput = page.locator('input[name="items.0.productid"]');
    this.submitButton = page.getByRole('button', { name: 'Create', exact: true });
  }

  async openList() {
    const baseUrl = process.env.BASE_URL || 'https://dkp8f948u7rd1.cloudfront.net';
    await this.page.goto(baseUrl + '/invoice');
  }

  async openCreate() {
    const baseUrl = process.env.BASE_URL || 'https://dkp8f948u7rd1.cloudfront.net';
    await this.page.goto(baseUrl + '/createInvoice');
  }
}

module.exports = InvoicePage;
