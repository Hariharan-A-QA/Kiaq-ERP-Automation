@profitloss
Feature: Kiaq ERP Profit and Loss

  @positive
  Scenario: Open Profit and Loss from the sidebar
    Given the customer is logged in to the ERP dashboard
    When the customer opens the Profit and Loss page from the sidebar
    Then the Profit and Loss page should open
    And the Profit and Loss heading should be visible

  @positive
  Scenario: Period line is shown on the Profit and Loss page
    Given the customer is logged in to the ERP dashboard
    When the customer opens the Profit and Loss page from the sidebar
    Then the Profit and Loss period should be shown

  @positive
  Scenario: Summary cards are shown on the Profit and Loss page
    Given the customer is logged in to the ERP dashboard
    When the customer opens the Profit and Loss page from the sidebar
    Then the Profit and Loss summary cards should be visible

  @positive
  Scenario: Profit and Loss sections are shown
    Given the customer is logged in to the ERP dashboard
    When the customer opens the Profit and Loss page from the sidebar
    Then the Profit and Loss section "Revenue" should be shown
    And the Profit and Loss section "Cost of Goods Sold" should be shown
    And the Profit and Loss section "Operating Profit" should be shown
    And the Profit and Loss section "Net Profit" should be shown

  @positive
  Scenario: Sidebar link moves from Profit and Loss to Balance Sheet
    Given the customer is logged in to the ERP dashboard
    When the customer opens the Profit and Loss page from the sidebar
    And the customer clicks the sidebar link "Balance Sheet"
    Then the URL path should contain "/balance_sheet"

  @negative
  Scenario: Profit and Loss page cannot be opened without logging in
    When the customer opens the profit and loss page directly
    Then the URL path should contain "/login"

