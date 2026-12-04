import { expect } from '@playwright/test';
import { ALL_SORT_ORDERS, expectedProductOrder } from '@/data/sortOrders';
import { CATALOGUE } from '@/data/products';
import { Then, When } from '@/fixtures/test';

Then('every listed product has the expected name, price, and a distinct image', async ({ inventoryPage }) => {
  const shown = await inventoryPage.displayedProducts();
  expect(shown.map(({ name, price }) => ({ name, price }))).toEqual(
    CATALOGUE.map(({ name, price }) => ({ name, price })),
  );

  const pictures = new Set(shown.map((product) => product.imageSource));
  expect(shown.every((product) => product.imageSource !== '')).toBe(true);
  expect(pictures.size).toBe(shown.length);
});

When('I open the first product', async ({ inventoryPage }) => {
  await inventoryPage.openProductDetails(CATALOGUE[0]!.name);
});

Then('its name and price match the catalogue and its description is shown', async ({ productDetailPage }) => {
  await productDetailPage.waitUntilLoaded();
  const detail = await productDetailPage.shownProduct();
  const catalogueEntry = CATALOGUE[0]!;

  expect(detail.name).toBe(catalogueEntry.name);
  expect(detail.price).toBe(catalogueEntry.price);
  expect(detail.description.length).toBeGreaterThan(0);
});

When('I sort products by {string}', async ({ inventoryPage }, label: string) => {
  const order = ALL_SORT_ORDERS.find((candidate) => candidate.label === label);
  expect(order, `Unknown catalogue sort option: ${label}`).toBeDefined();
  await inventoryPage.sortBy(order!);
});

Then('products appear in the expected order for {string}', async ({ inventoryPage }, label: string) => {
  const order = ALL_SORT_ORDERS.find((candidate) => candidate.label === label);
  expect(order, `Unknown catalogue sort option: ${label}`).toBeDefined();
  const expected = expectedProductOrder(CATALOGUE, order!).map(({ name, price }) => ({ name, price }));

  await expect
    .poll(async () =>
      (await inventoryPage.displayedProducts()).map(({ name, price }) => ({ name, price })),
    )
    .toEqual(expected);
});
