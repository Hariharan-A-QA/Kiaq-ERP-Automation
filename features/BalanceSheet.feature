@balancesheet
Feature: Kiaq ERP Balance Sheet

  @positive
  Scenario: Balance Sheet page shows the heading and the as-of date
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Balance Sheet"
    Then the heading "Balance Sheet" should be visible
    And the balance sheet as-of date should be shown

  @positive
  Scenario: Export button is visible on the Balance Sheet
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Balance Sheet"
    Then the balance sheet Export button should be visible

  @positive
  Scenario: Assets, Liabilities and Equity sections are shown
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Balance Sheet"
    Then the section "Assets" should be shown
    And the section "Liabilities" should be shown
    And the section "Equity" should be shown

  @positive
  Scenario: Assets rows and total are shown with rupee amounts
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Balance Sheet"
    Then the rows "Cash", "Bank" and "Accounts Receivable" should be shown with rupee amounts
    And the row "Total Assets" should be shown with a rupee amount

  @positive
  Scenario: Liabilities and Equity totals are shown
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Balance Sheet"
    Then the row "Output GST" should be shown with a rupee amount
    And the row "Total Liabilities" should be shown with a rupee amount
    And the row "Net Profit" should be shown with a rupee amount
    And the row "Total Equity" should be shown with a rupee amount

  @positive
  Scenario: Balance Summary shows Assets equal to Liabilities and Equity
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Balance Sheet"
    Then the Balance Summary Total Assets should equal Total Liabilities and Equity
    And the Balance Summary difference should be "₹0.00"

  @positive
  Scenario: Balance status shows Balanced
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Balance Sheet"
    Then the balance status should be "Balanced"

  @positive
  Scenario: Sidebar link opens the Balance Sheet page
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Balance Sheet"
    Then the URL path should contain "/balance_sheet"

  @negative
  Scenario: Balance Sheet cannot be opened without logging in
    When the customer opens the balance sheet page directly
    Then the URL path should contain "/login"
