@dashboard
Feature: Kiaq ERP Dashboard

  @positive
  Scenario: Greeting and summary cards are shown after login
    Given the customer is logged in to the ERP dashboard
    Then the dashboard greeting should be visible
    And the summary cards should be visible

  @positive
  Scenario: AI banner and dashboard sections are displayed
    Given the customer is logged in to the ERP dashboard
    Then the AI banner should be visible
    And the dashboard sections should be visible

  @positive
  Scenario: Recent Transactions table shows rows
    Given the customer is logged in to the ERP dashboard
    Then the Recent Transactions table should show at least one row

  @positive
  Scenario: Next button moves to the second page
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the Next button
    Then the pagination should show "Page 2 of 2"

  @positive
  Scenario: Date range panel opens with From, To, Clear and Done
    Given the customer is logged in to the ERP dashboard
    When the customer opens the Select Date Range panel
    Then the date range panel should show From, To, Clear and Done

  @positive
  Scenario: Sidebar link opens the Invoice page
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Invoice"
    Then the URL path should contain "/invoice"

  @positive
  Scenario: Logout returns the customer to the login page
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the Logout button
    Then the URL path should contain "/login"

  @negative
  Scenario: Dashboard cannot be opened without logging in
    When the customer opens the dashboard page
    Then the URL path should contain "/login"

  @negative
  Scenario: Previous button is disabled on the first page
    Given the customer is logged in to the ERP dashboard
    Then the Prev button should be disabled

