Feature: Performance for the slow account
  The required performance account can still reach the catalogue within the acceptance limit.

  @performance
  Scenario: Login reaches the catalogue within the performance budget
    Given the login page is open with no saved session
    When I sign in as the performance user and measure the elapsed time
    Then the catalogue loads within the configured performance budget
