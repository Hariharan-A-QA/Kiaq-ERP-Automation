@payment
Feature: Kiaq ERP Payment

  @positive
  Scenario: Payment page shows the heading and the three summary cards
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Payments"
    Then the heading "Payment" should be visible
    And the payment summary cards should be visible

  @positive
  Scenario: Payment table shows the expected column headers
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Payments"
    Then the payment table should show the column headers

  @positive
  Scenario: Payment table lists payment ids with rupee amounts and a status
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Payments"
    Then the payment table should show at least one payment id
    And the payment amounts should be shown in rupees
    And the first payment status should be "SUCCESS"

   @positive
  Scenario: Searching by payment id shows that payment
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Payments"
    And the customer searches payments for the first payment id
    Then the payment table should show the searched payment id


  @positive
  Scenario: Payment method filter narrows the list to UPI payments
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Payments"
    And the customer selects "UPI" in the payment method filter
    Then the payment list should show only "UPI" payments


  @positive
  Scenario: Rows per page options are 5, 10, 20 and 50
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Payments"
    Then the payment page size options should be 5, 10, 20 and 50

  @positive
  Scenario: Choosing 5 rows per page shows at most 5 payments
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Payments"
    And the customer chooses "5" rows per page in the payment table
    Then the payment table should show at most 5 rows

  @positive
  Scenario: Next button moves the payment table to page 2
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Payments"
    And the customer clicks Next in the payment table
    Then the payment pagination should show page 2

  @positive
  Scenario: Record Payment button opens the Record Transaction form
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Payments"
    And the customer clicks the Record Payment button
    Then the heading "Record Transaction" should be visible
    And the record transaction form should show the required fields

  @positive
  Scenario: Record Transaction form has a disabled Date field
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Payments"
    And the customer clicks the Record Payment button
    Then the payment Date field should be disabled

  @positive
  Scenario: Transaction Type dropdown lists the four transaction types
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Payments"
    And the customer clicks the Record Payment button
    Then the transaction type dropdown should list "Cash Sale", "Sales Invoice", "Sales Invoice Accrual" and "Service Invoice Accrual"

  @positive
  Scenario: Select Invoice dropdown is available on the Record Transaction form
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Payments"
    And the customer clicks the Record Payment button
    Then the invoice dropdown should list at least one invoice


  @positive
  Scenario: Payment Method dropdown lists the payment methods
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Payments"
    And the customer clicks the Record Payment button
    Then the payment method dropdown should list "Bank Transfer", "UPI" and "Cash On Delivery"

  @positive
  Scenario: Invoice Payment is selected by default on the Record Transaction form
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Payments"
    And the customer clicks the Record Payment button
    Then the Invoice Payment option should be selected by default
    And the text "What we'll post" should be visible

  @negative
  Scenario: Search with no match shows no payment ids
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Payments"
    And the customer searches payments for "PAY-999999"
    Then the payment table should show no payment ids

  @negative
  Scenario: Prev button is disabled on the first page
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Payments"
    Then the payment Prev button should be disabled

  @negative
  Scenario: Saving an empty Record Transaction form keeps the user on the form
    Given the customer is logged in to the ERP dashboard
    When the customer clicks the sidebar link "Payments"
    And the customer clicks the Record Payment button
    And the customer clicks the Save button on the record transaction form
    Then the heading "Record Transaction" should be visible

  @negative
  Scenario: Payment page cannot be opened without logging in
    When the customer opens the payment page directly
    Then the URL path should contain "/login"
