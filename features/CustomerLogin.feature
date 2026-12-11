@login
Feature: Kiaq ERP Customer Login

  Background:
    Given the customer is on the login page

  @positive
  Scenario: Successful login with valid credentials
    When the customer logs in with valid credentials
    Then the customer should be redirected away from the login page

  @positive
  Scenario: Password is masked by default
    When the customer types a password
    Then the password should be masked

  @positive
  Scenario: Navigate to the register page from the login page
    When the customer clicks the Register link
    Then the customer should be on the register page

  @negative
  Scenario Outline: Login is rejected for invalid input
    When the customer enters email "<email>" and password "<password>"
    And the customer clicks the Login button
    Then the customer should remain on the login page
    And an error message should be displayed

    Examples:
      | email             | password      |
      | wrong@example.com | WrongPass@123 |
      | valid@example.com | WrongPass@123 |
      | invalid-email     | Test@1234     |
      | valid@example.com |               |
      |                   | Test@1234     |
      |                   |               |
