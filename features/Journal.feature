@journal
Feature: Kiaq ERP Journal

  @positive
  Scenario: Journal page shows the heading and the Total Credit and Total Debit cards
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Journal"
    Then the Journal heading and total cards should be visible

  @positive
  Scenario: Journal table shows the expected column headers
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Journal"
    Then the journal table should show the column headers

  @positive
  Scenario: Journal entries are shown as Balanced
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Journal"
    Then the journal table should show at least one journal id
    And the first journal type should be "Balanced"

  @positive
  Scenario: Searching by journal id shows that journal
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Journal"
    And the customer searches journals for the first journal id
    Then the journal table should show the searched journal id

  @positive
  Scenario: Rows per page options are 5, 10, 20 and 50
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Journal"
    Then the journal page size options should be 5, 10, 20 and 50

  @positive
  Scenario: Choosing 5 rows per page shows at most 5 journals
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Journal"
    And the customer chooses "5" rows per page in the journal table
    Then the journal table should show at most 5 rows
    And the journal pagination should show a page count

  @positive
  Scenario: Sidebar link opens the Journal page
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Journal"
    Then the URL path should contain "/journal"

  @negative
  Scenario: Search with no match shows no journal ids
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Journal"
    And the customer searches journals for "JOUR_999999"
    Then the journal table should show no journal ids

  @negative
  Scenario: Prev button is disabled on the first page
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Journal"
    Then the journal Prev button should be disabled

  @negative
  Scenario: Journal page cannot be opened without logging in
    When the customer opens the journal page directly
    Then the URL path should contain "/login"
