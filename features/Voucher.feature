@voucher
Feature: Kiaq ERP Voucher

  @positive
  Scenario: Voucher page shows the heading and the four summary cards
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Voucher"
    Then the Voucher heading and summary cards should be visible

  @positive
  Scenario: Voucher table shows the expected column headers
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Voucher"
    Then the voucher table should show the column headers

  @positive
  Scenario: Voucher table lists vouchers with rupee amounts and POSTED status
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Voucher"
    Then the voucher table should show at least one voucher id
    And the voucher amounts should be shown in rupees
    And the first voucher status should be "POSTED"

  @positive
  Scenario: Searching by voucher id shows that voucher
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Voucher"
    And the customer searches vouchers for the first voucher id
    Then the voucher table should show the searched voucher id

  @positive
  Scenario: Rows per page options are 5, 10, 20 and 50
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Voucher"
    Then the voucher page size options should be 5, 10, 20 and 50

  @positive
  Scenario: Choosing 5 rows per page shows at most 5 vouchers
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Voucher"
    And the customer chooses "5" rows per page in the voucher table
    Then the voucher table should show at most 5 rows
    And the voucher pagination should show a page count

  @positive
  Scenario: Sidebar link opens the Voucher page
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Voucher"
    Then the URL path should contain "/voucher"

  @negative
  Scenario: Search with no match shows no voucher ids
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Voucher"
    And the customer searches vouchers for "VCH-999999"
    Then the voucher table should show no voucher ids

  @negative
  Scenario: Prev button is disabled on the first page
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Voucher"
    Then the voucher Prev button should be disabled

  @negative
  Scenario: Voucher page cannot be opened without logging in
    When the customer opens the voucher page directly
    Then the URL path should contain "/login"
