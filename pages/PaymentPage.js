class PaymentPage {
  constructor(page) {
    this.page = page;


    this.searchInput = page.getByPlaceholder('Search by Payment ID, Transaction Id', { exact: true });
    this.recordPaymentButton = page.getByRole('button', { name: 'Record Payment', exact: true });

   
    this.methodFilterSelect = page.locator('select').filter({
      has: page.locator('option[value="ALL"]'),
    });

   
    this.pageSizeSelect = page.locator('select').filter({
      has: page.locator('option[value="10"]'),
    });

    this.rows = page.locator('table tbody tr');
    this.paymentIds = page.locator('table tbody td span', { hasText: /^PAY-\d{4}$/ });
    this.pageInfo = page.getByText(/^Page \d+ of \d+$/);
    this.prevButton = page.getByRole('button', { name: 'Prev', exact: true });
    this.nextButton = page.getByRole('button', { name: 'Next', exact: true });

    
    this.invoiceTabButton = page.getByRole('button', { name: 'Invoice Payment', exact: true });
    this.otherTabButton = page.getByRole('button', { name: 'Other Transaction', exact: true });
    this.transactionTypeSelect = page.locator('select[name="transactionType"]');
    this.invoiceSelect = page.locator('select[name="invoiceId"]');
    this.amountInput = page.locator('input[name="amount"]');
    this.paymentMethodSelect = page.locator('select[name="paymentMethod"]');
    this.dateInput = page.locator('input[name="paymentDate"]');
    this.customerIdInput = page.locator('input[name="customerId"]');
    this.referenceInput = page.locator('input[name="referenceNumber"]');
    this.saveButton = page.getByRole('button', { name: 'Save', exact: true });
  }

  async openList() {
    const baseUrl = process.env.BASE_URL || 'https://dkp8f948u7rd1.cloudfront.net';
    await this.page.goto(baseUrl + '/payments');
  }
}

module.exports = PaymentPage;
