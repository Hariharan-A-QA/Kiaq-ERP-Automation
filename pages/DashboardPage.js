class DashboardPage {
  constructor(page) {
    this.page = page;

    this.greeting = page.getByRole('heading', { level: 1 });
    this.searchInput = page.getByPlaceholder('Search', { exact: true });

  
    this.dateRangeButton = page.getByRole('button', { name: 'Select Date Range', exact: true });
    this.fromDateInput = page.getByPlaceholder('YYYY-MM-DD').first();
    this.toDateInput = page.getByPlaceholder('YYYY-MM-DD').last();
    this.clearButton = page.getByRole('button', { name: 'Clear', exact: true });
    this.doneButton = page.getByRole('button', { name: 'Done', exact: true });

    
    this.transactionRows = page.locator('table tbody tr');
    this.pageSizeSelect = page.locator('select').filter({
      has: page.locator('option[value="10"]'),
    });
    this.nextButton = page.getByRole('button', { name: 'Next', exact: true });
    this.prevButton = page.getByRole('button', { name: 'Prev', exact: true });

    this.logoutButton = page.getByRole('button', { name: 'Logout', exact: true });
  }

  async open() {
    const baseUrl = process.env.BASE_URL || 'https://dkp8f948u7rd1.cloudfront.net';
    await this.page.goto(baseUrl + '/dashboard');
  }

  sidebarLink(name) {
    return this.page.getByRole('link', { name: name, exact: true });
  }

  quickAccessButton(name) {
    return this.page.getByRole('button', { name: name });
  }
}

module.exports = DashboardPage;
