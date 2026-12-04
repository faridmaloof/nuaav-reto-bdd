Feature: Cart and checkout
  Customers can manage their cart and complete an order with valid information.

  Background:
    Given I am signed in with valid credentials and viewing the product catalogue

  Scenario: A new cart is empty
    When I open my cart
    Then the cart has no products

  @smoke
  Scenario: Adding a product updates the cart
    When I add "Sauce Labs Backpack" to my cart
    Then the cart shows one product and I can remove it from the catalogue

  Scenario: A customer can remove a product from the cart
    Given my cart contains "Sauce Labs Backpack"
    When I remove "Sauce Labs Backpack" from my cart
    Then the cart has no products

  Scenario Outline: Checkout requires each customer detail
    Given I have a product in my cart and am on the customer details page
    When I submit the form without my "<missing detail>"
    Then I am asked to provide the "<missing detail>"

    Examples:
      | missing detail |
      | first name     |
      | last name      |
      | postal code    |

  @smoke
  Scenario: The order summary shows the selected products and correct total
    Given I have these products in my cart:
      | name                  |
      | Sauce Labs Backpack   |
      | Sauce Labs Bike Light |
    When I provide valid customer details
    Then the order summary shows the selected products and correct total

  @smoke
  Scenario: A customer completes an order
    Given I am reviewing an order with valid customer details
    When I finish my order
    Then my order is confirmed and my cart is empty
