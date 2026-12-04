import type { Page } from '@playwright/test';
import { AuthenticatedPage } from '@/pages/base/AuthenticatedPage';
import { CartLocators } from '@/pages/cart/CartLocators';

export class CartPage extends AuthenticatedPage {
  protected readonly path = '/cart.html';
  readonly ui: CartLocators;

  constructor(page: Page) {
    super(page);
    this.ui = new CartLocators(page);
  }

  async waitUntilLoaded(): Promise<void> {
    await this.expectHeading('Your Cart');
  }

  async itemNames(): Promise<string[]> {
    return this.ui.itemNames.allInnerTexts();
  }

  async removeProduct(productName: string): Promise<void> {
    await this.ui.removeButton(productName).click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.ui.checkoutButton.click();
  }
}
