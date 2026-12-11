class OrganizationPage {
  constructor(page) {
    this.page = page;

    this.editButton = page.getByRole('button', { name: 'Edit', exact: true });
    this.overviewTab = page.getByText('Overview', { exact: true });
    this.branchListTab = page.getByText('Branch List', { exact: true });

    this.editHeading = page.getByText('Edit Company Profile', { exact: true });
    this.companyNameInput = page.locator('input[name="organizationName"]');
    this.companyEmailInput = page.locator('input[name="companyEmail"]');
    this.businessTypeSelect = page.locator('select[name="businessType"]');
    this.saveButton = page.getByRole('button', { name: 'Save Details', exact: true });
  }

  async open() {
    const baseUrl = process.env.BASE_URL || 'https://dkp8f948u7rd1.cloudfront.net';
    await this.page.goto(baseUrl + '/organization');
  }

  summaryCard(label) {
    return this.page.getByText(label, { exact: true }).first();
  }

  profileLabel(label) {
    return this.page.getByText(label, { exact: true }).first();
  }
}

module.exports = OrganizationPage;
