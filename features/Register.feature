@register
Feature: Kiaq ERP Company Registration

  Background:
    Given the user is on the register page

  @positive
  Scenario: Successful registration with valid details
    When the user fills in valid registration details
    And the user clicks the Register button
    Then the user should leave the register page

  @positive
  Scenario: Navigate to the login page from the register page
    When the user clicks the Login link
    Then the customer should be on the login page

  @negative
  Scenario Outline: Registration is blocked for invalid input
    When the user fills in registration details with company "<company>", email "<email>", mobile "<mobile>", password "<password>" and confirm password "<confirm>"
    And the user clicks the Register button
    Then the user should remain on the register page

    Examples:
      | company     | email              | mobile     | password      | confirm       |
      |             |                    |            |               |               |
      | Acme Ltd    | invalid-email      | 9876543210 | Test@1234     | Test@1234     |
      | Acme Ltd    | qa@example.com     | 123        | Test@1234     | Test@1234     |
      | Acme Ltd    | qa@example.com     | abcdefghij | Test@1234     | Test@1234     |
      | Acme Ltd    | qa@example.com     | 9876543210 | Test@1234     | Other@999     |
      | Acme Ltd    | qa@example.com     | 9876543210 |               |               |
