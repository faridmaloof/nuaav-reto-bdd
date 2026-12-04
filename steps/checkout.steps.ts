import { expect } from '@playwright/test';
import { CHECKOUT_ERRORS, ORDER_CONFIRMATION } from '@/data/messages';
import { VALID_CUSTOMER } from '@/data/customers';
import { BACKPACK, CATALOGUE } from '@/data/products';
import { Then, When, Given } from '@/fixtures/test';
import type { DataTable } from 'playwright-bdd';
import { calculateOrderTotals } from '@/utils/money';

When('I open my cart', async ({ inventoryPage, cartPage }) => {
  await inventoryPage.header.openCart();
  await cartPage.waitUntilLoaded();
});

Then('the cart has no products', async ({ cartPage, inventoryPage }) => {
  expect(await cartPage.itemNames()).toEqual([]);
  await inventoryPage.header.expectCartCount(0);
});

When('I add {string} to my cart', async ({ inventoryPage }, productName: string) => {
  await inventoryPage.addToCart(productName);
});

Then('the cart shows one product and I can remove it from the catalogue', async ({ inventoryPage }) => {
  await inventoryPage.header.expectCartCount(1);
  await expect(inventoryPage.ui.removeButton(BACKPACK.name)).toBeVisible();
  await expect(inventoryPage.ui.addToCartButton(BACKPACK.name)).toHaveCount(0);
});

Given('my cart contains {string}', async ({ inventoryPage, cartPage }, productName: string) => {
  await inventoryPage.addToCart(productName);
  await inventoryPage.header.openCart();
  await cartPage.waitUntilLoaded();
  expect(await cartPage.itemNames()).toEqual([productName]);
});

When('I remove {string} from my cart', async ({ cartPage }, productName: string) => {
  await cartPage.removeProduct(productName);
});

Given('I have a product in my cart and am on the customer details page', async ({ inventoryPage, checkoutFlow }) => {
  await inventoryPage.addToCart(BACKPACK.name);
  await checkoutFlow.goToCheckoutForm();
});

When('I submit the form without my {string}', async ({ checkoutInformationPage }, detail: string) => {
  const customer = { ...VALID_CUSTOMER };
  if (detail === 'first name') customer.firstName = '';
  else if (detail === 'last name') customer.lastName = '';
  else if (detail === 'postal code') customer.postalCode = '';
  else throw new Error(`Unsupported customer detail: ${detail}`);

  await checkoutInformationPage.fillCustomerInformation(customer);
  await checkoutInformationPage.continue();
});

Then('I am asked to provide the {string}', async ({ checkoutInformationPage }, detail: string) => {
  const expectedError = detail === 'first name'
    ? CHECKOUT_ERRORS.firstNameRequired
    : detail === 'last name'
      ? CHECKOUT_ERRORS.lastNameRequired
      : detail === 'postal code'
        ? CHECKOUT_ERRORS.postalCodeRequired
        : undefined;

  expect(expectedError, `Unsupported customer detail: ${detail}`).toBeDefined();
  await expect(checkoutInformationPage.ui.errorBanner).toContainText(expectedError!);
  await checkoutInformationPage.expectToBeOnThisPage();
});

Given('I have these products in my cart:', async ({ inventoryPage, scenario }, products: DataTable) => {
  scenario.products = products.hashes().map((row) => row.name!);
  await inventoryPage.addAllToCart(scenario.products);
});

Given('I am reviewing an order with valid customer details', async ({ inventoryPage, checkoutFlow }) => {
  await inventoryPage.addToCart(BACKPACK.name);
  await checkoutFlow.goToOrderOverview(VALID_CUSTOMER);
});

When('I provide valid customer details', async ({ checkoutFlow }) => {
  await checkoutFlow.goToOrderOverview(VALID_CUSTOMER);
});

Then('the order summary shows the selected products and correct total', async ({ checkoutOverviewPage, scenario }) => {
  expect((await checkoutOverviewPage.itemNames()).sort()).toEqual([...scenario.products].sort());

  const products = CATALOGUE.filter((product) => scenario.products.includes(product.name));
  const expected = calculateOrderTotals(products.map((product) => product.price));
  const shown = await checkoutOverviewPage.totalsShown();
  expect(shown.itemTotal).toBeCloseTo(expected.itemTotal, 2);
  expect(shown.tax).toBeCloseTo(expected.tax, 2);
  expect(shown.total).toBeCloseTo(expected.total, 2);
});

When('I finish my order', async ({ checkoutOverviewPage }) => {
  await checkoutOverviewPage.finish();
});

Then('my order is confirmed and my cart is empty', async ({ checkoutCompletePage, inventoryPage }) => {
  await checkoutCompletePage.waitUntilLoaded();
  await expect(checkoutCompletePage.ui.confirmationHeader).toHaveText(ORDER_CONFIRMATION);
  await checkoutCompletePage.header.expectCartCount(0);

  await checkoutCompletePage.backToProducts();
  await inventoryPage.waitUntilLoaded();
  await inventoryPage.header.expectCartCount(0);
});
