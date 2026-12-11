@cashflow
Feature: Kiaq ERP Cash Flow

  @positive
  Scenario: Open Cash Flow from the sidebar
    Given the customer is logged in to the ERP dashboard
    When the customer opens the Cash Flow page from the sidebar
    Then the Cash Flow page should open
    And the Cash Flow heading should be visible

  @positive
  Scenario: Period line is shown on the Cash Flow page
    Given the customer is logged in to the ERP dashboard
    When the customer opens the Cash Flow page from the sidebar
    Then the Cash Flow period should be shown

  @positive
  Scenario: Summary cards are shown on the Cash Flow page
    Given the customer is logged in to the ERP dashboard
    When the customer opens the Cash Flow page from the sidebar
    Then the Cash Flow summary cards should be visible

  @positive
  Scenario: Net Cash Statistic chart is shown
    Given the customer is logged in to the ERP dashboard
    When the customer opens the Cash Flow page from the sidebar
    Then the Net Cash Statistic chart should be shown

  @positive
  Scenario: Cash Flow sections are shown
    Given the customer is logged in to the ERP dashboard
    When the customer opens the Cash Flow page from the sidebar
    Then the Cash Flow section "Operating Activities" should be shown
    And the Cash Flow section "Investing Activities" should be shown
    And the Cash Flow section "Financing Activities" should be shown
    And the Cash Flow section "Cash Position Summary" should be shown

  @positive
  Scenario: Period dropdown lists Yearly, Monthly and Weekly
    Given the customer is logged in to the ERP dashboard
    When the customer opens the Cash Flow page from the sidebar
    Then the cash flow period dropdown should list "Yearly", "Monthly" and "Weekly"

  @positive
  Scenario: Choosing Monthly in the period dropdown updates the selection
    Given the customer is logged in to the ERP dashboard
    When the customer opens the Cash Flow page from the sidebar
    And the customer selects "monthly" in the cash flow period dropdown
    Then the cash flow period dropdown should show "monthly"

  @positive
  Scenario: Sidebar link moves from Cash Flow to Profit and Loss
    Given the customer is logged in to the ERP dashboard
    When the customer opens the Cash Flow page from the sidebar
    And the customer clicks the sidebar link "Profit & Loss"
    Then the Profit and Loss page should open from Cash Flow

  @negative
  Scenario: Cash Flow page cannot be opened without logging in
    When the customer opens the cash flow page directly
    Then the URL path should contain "/login"
