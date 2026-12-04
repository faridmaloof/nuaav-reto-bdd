Feature: Authentication
  SauceDemo users can sign in, reach the product catalogue, and end their session.

  @smoke
  Scenario Outline: Sign in with the supplied credentials
    Given the login page is open with no saved session
    When I submit username "<username>" and password "<password>"
    Then I see "<outcome>"

    Examples:
      | username          | password     | outcome                        |
      | standard_user      | secret_sauce | the product catalogue           |
      | locked_out_user    | secret_sauce | a locked-account message        |
      | invalid_user       | wrong_secret | an invalid-credentials message  |

  Scenario: A signed-in user can sign out
    Given I am signed in with valid credentials and viewing the product catalogue
    When I sign out
    Then the login page is shown

  Scenario: A visitor cannot open the product catalogue without signing in
    Given I have no saved session
    When I request the protected product catalogue
    Then I am told I need to sign in to continue
