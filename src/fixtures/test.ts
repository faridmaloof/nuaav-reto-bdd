import { expect } from '@playwright/test';
import { createBdd, test as base } from 'playwright-bdd';
import { CheckoutFlow } from '@/flows/CheckoutFlow';
import { CartPage } from '@/pages/cart/CartPage';
import { CheckoutCompletePage } from '@/pages/checkout/complete/CheckoutCompletePage';
import { CheckoutInformationPage } from '@/pages/checkout/information/CheckoutInformationPage';
import { CheckoutOverviewPage } from '@/pages/checkout/overview/CheckoutOverviewPage';
import { InventoryPage } from '@/pages/inventory/catalog/InventoryPage';
import { ProductDetailPage } from '@/pages/inventory/product-detail/ProductDetailPage';
import { LoginPage } from '@/pages/login/LoginPage';

interface PageObjects {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  productDetailPage: ProductDetailPage;
  cartPage: CartPage;
  checkoutInformationPage: CheckoutInformationPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
}

interface Flows {
  checkoutFlow: CheckoutFlow;
}

export type ScreenshotMode = 'BeforeStep' | 'AfterStep' | 'BeforeAfterStep';

interface ScenarioState {
  products: string[];
  performanceElapsedMs: number;
  beforeStepScreenshot?: Buffer;
}

export const test = base.extend<PageObjects & Flows & {
  scenario: ScenarioState;
  screenshotMode: ScreenshotMode;
}>({
  screenshotMode: ['BeforeAfterStep', { option: true }],
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  productDetailPage: async ({ page }, use) => {
    await use(new ProductDetailPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutInformationPage: async ({ page }, use) => {
    await use(new CheckoutInformationPage(page));
  },
  checkoutOverviewPage: async ({ page }, use) => {
    await use(new CheckoutOverviewPage(page));
  },
  checkoutCompletePage: async ({ page }, use) => {
    await use(new CheckoutCompletePage(page));
  },

  checkoutFlow: async ({ inventoryPage, cartPage, checkoutInformationPage, checkoutOverviewPage }, use) => {
    await use(new CheckoutFlow(inventoryPage, cartPage, checkoutInformationPage, checkoutOverviewPage));
  },
  scenario: async ({}, use) => {
    await use({ products: [], performanceElapsedMs: 0 });
  },
});

export const { Given, When, Then, BeforeStep, AfterStep } = createBdd(test);
export { expect };
