Feature: Product catalogue
  Customers can browse products, open a product, and choose how the catalogue is sorted.

  Background:
    Given I am signed in with valid credentials and viewing the product catalogue

  @smoke
  Scenario: The catalogue shows every product with its own image
    Then every listed product has the expected name, price, and a distinct image

  Scenario: A product page shows the selected product details
    When I open the first product
    Then its name and price match the catalogue and its description is shown

  Scenario Outline: Sort the product catalogue
    When I sort products by "<sort option>"
    Then products appear in the expected order for "<sort option>"

    Examples:
      | sort option             |
      | Name (A to Z)           |
      | Name (Z to A)           |
      | Price (low to high)     |
      | Price (high to low)     |
