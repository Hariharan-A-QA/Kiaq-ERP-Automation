@organization
Feature: Kiaq ERP Organization Profile

  @positive
  Scenario: Organization overview shows the summary cards
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Organization"
    Then the URL path should contain "/organization"
    And the organization summary cards should be visible

  @positive
  Scenario: Company profile details are displayed
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Organization"
    Then the company profile should show "Organization Name", "Email" and "Financial Year"

  @positive
  Scenario: Edit button opens the Edit Company Profile page
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Organization"
    And the customer clicks the Edit button
    Then the Edit Company Profile heading should be visible

  @positive
  Scenario: Edit form is pre-filled with the existing company name
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Organization"
    And the customer clicks the Edit button
    Then the Company Name field should not be empty

  @positive
  Scenario: Business Type dropdown lists the standard business types
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Organization"
    And the customer clicks the Edit button
    Then the Business Type dropdown should list the standard business types

  @negative
  Scenario: Saving with an invalid email keeps the customer on the edit page
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Organization"
    And the customer clicks the Edit button
    And the customer enters "invalid-email" as the company email
    And the customer clicks the Save Details button
    Then the Edit Company Profile heading should be visible

  @negative
  Scenario: Saving with an empty Company Name keeps the customer on the edit page
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Organization"
    And the customer clicks the Edit button
    And the customer clears the Company Name field
    And the customer clicks the Save Details button
    Then the Edit Company Profile heading should be visible

  @negative
  Scenario: Organization page cannot be opened without logging in
    When the customer opens the organization page directly
    Then the URL path should contain "/login"
