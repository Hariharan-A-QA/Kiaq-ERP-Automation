@coa
Feature: Kiaq ERP Chart of Account

  @positive
  Scenario: COA Templates page shows the three templates with counts
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Chart of Account"
    Then the COA Templates heading and the three templates should be visible
    And the template account counts should be shown

  @positive
  Scenario: Account table shows the expected column headers
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Chart of Account"
    Then the account table should show the Account Code, Account Type and Account Role headers

  @positive
  Scenario: Searching by code 1110 shows that account
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Chart of Account"
    And the customer searches the chart of accounts for "1110"
    Then the account table should show code "1110"

  @positive
  Scenario: Choosing 10 rows per page shows at most 10 rows
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Chart of Account"
    And the customer chooses "10" rows in the account table
    Then the account table should show at most 10 rows

  @positive
  Scenario: Next button moves the account table to page 2
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Chart of Account"
    And the customer clicks Next in the account table
    Then the account table pagination should show page 2

  @positive
  Scenario: Sidebar link opens the Chart of Account page
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Chart of Account"
    Then the URL path should contain "/chart_of_account"

  @negative
  Scenario: Search with no match shows no account rows
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Chart of Account"
    And the customer searches the chart of accounts for "9999"
    Then the account table should show no account code rows

  @negative
  Scenario: Prev button is disabled on the first page
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Chart of Account"
    Then the account table Prev button should be disabled

  @negative
  Scenario: Chart of Account page cannot be opened without logging in
    When the customer opens the Chart of Account page directly
    Then the URL path should contain "/login"