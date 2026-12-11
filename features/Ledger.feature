@ledger
Feature: Kiaq ERP Ledger

  @positive
  Scenario: Ledger page shows the heading and the five summary cards
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Ledger"
    Then the Ledger heading and summary cards should be visible

  @positive
  Scenario: Monthly Credits and Debits chart is displayed with its legend
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Ledger"
    Then the Monthly Credits and Debits chart should be visible
    And the chart legend should show "Credits" and "Debits"

  @positive
  Scenario: Ledger table shows the expected column headers
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Ledger"
    Then the ledger table should show the column headers

  @positive
  Scenario: Ledger table lists ledger ids with rupee amounts
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Ledger"
    Then the ledger table should show at least one ledger id
    And the ledger amounts should be shown in rupees

  @positive
  Scenario: Searching by ledger id shows that entry
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Ledger"
    And the customer searches ledger entries for "LED-0011"
    Then the ledger table should show ledger id "LED-0011"

  @positive
  Scenario: Account role filter narrows the table to CASH entries
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Ledger"
    And the customer selects "CASH" in the account role filter
    Then the ledger table should show only "CASH" account roles

  @positive
  Scenario: Rows per page options are 5, 10, 20 and 50
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Ledger"
    Then the ledger page size options should be 5, 10, 20 and 50

  @positive
  Scenario: Choosing 5 rows per page shows at most 5 entries
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Ledger"
    And the customer chooses "5" rows per page in the ledger table
    Then the ledger table should show at most 5 rows
    And the ledger pagination should show a page count

  @positive
  Scenario: Sidebar link opens the Ledger page
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Ledger"
    Then the URL path should contain "/ledger"

  @negative
  Scenario: Search with no match shows no ledger ids
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Ledger"
    And the customer searches ledger entries for "LED-999999"
    Then the ledger table should show no ledger ids

  @negative
  Scenario: Prev button is disabled on the first page
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Ledger"
    Then the ledger Prev button should be disabled

  @negative
  Scenario: Ledger page cannot be opened without logging in
    When the customer opens the ledger page directly
    Then the URL path should contain "/login"
