@invoice
Feature: Kiaq ERP Invoice

  @positive
  Scenario: Invoice page shows the heading and the three summary cards
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Invoice"
    Then the heading "Invoice" should be visible
    And the cards "Total Invoice", "Total Paid" and "OverDue" should be visible

  @positive
  Scenario: Invoice table shows the expected column headers
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Invoice"
    Then the invoice table should show the column headers

  @positive
  Scenario: Invoice table lists invoice ids with rupee amounts and a status
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Invoice"
    Then the invoice table should show at least one invoice id
    And the invoice amounts should be shown in rupees
    And the first invoice status should be one of "Paid", "Unpaid" or "Partial"

  @positive
  Scenario: Searching by invoice id shows that invoice
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Invoice"
    And the customer searches invoices for "INV-0058"
    Then the invoice table should show invoice id "INV-0058"

  @positive
  Scenario: Period dropdown lists All Periods, May, June and July 2026
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Invoice"
    Then the period dropdown should list "All Periods", "May 2026", "June 2026" and "July 2026"

  @positive
  Scenario: Choosing 5 rows per page shows at most 5 invoices
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Invoice"
    And the customer chooses "5" rows per page in the invoice table
    Then the invoice table should show at most 5 rows

  @positive
  Scenario: Next button moves the invoice table to page 2
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Invoice"
    And the customer clicks Next in the invoice table
    Then the invoice pagination should show page 2

  @positive
  Scenario: Create Invoice button opens the create form
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Invoice"
    And the customer clicks the Create Invoice button
    Then the heading "Create Invoice" should be visible
    And the create invoice form should show the required fields

  @positive
  Scenario: Create form prefills Currency as INR and an Issue Date
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Invoice"
    And the customer clicks the Create Invoice button
    Then the create invoice currency should be "INR"
    And the create invoice issue date should be filled

  @positive
  Scenario: Clicking an invoice id opens its details page
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Invoice"
    And the customer clicks invoice id "INV-0058" in the invoice table
    Then the URL path should contain "/invoiceDetails/INV-0058"
    And the heading "Invoice-2026-0058" should be visible
    And the cards "Invoice Total", "Recieved" and "Balance Due" should be visible
    And the text "GRAND_TOTAL" should be visible

  @negative
  Scenario: Search with no match shows no invoice ids
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Invoice"
    And the customer searches invoices for "INV-999999"
    Then the invoice table should show no invoice ids

  @negative
  Scenario: Create form with empty required fields shows a validation message
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Invoice"
    And the customer clicks the Create Invoice button
    And the customer clicks the Create button on the invoice form
    Then the validation message "Customer is required" should be shown
    And the URL path should contain "/createInvoice"

  @negative
  Scenario: Prev button is disabled on the first page
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Invoice"
    Then the invoice Prev button should be disabled

  @negative
  Scenario: Invoice page cannot be opened without logging in
    When the customer opens the invoice page directly
    Then the URL path should contain "/login"

  @negative
  Scenario: Create Invoice page cannot be opened without logging in
    When the customer opens the create invoice page directly
    Then the URL path should contain "/login"
