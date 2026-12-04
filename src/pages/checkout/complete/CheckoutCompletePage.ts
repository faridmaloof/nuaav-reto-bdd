import type { Page } from '@playwright/test';
import { AuthenticatedPage } from '@/pages/base/AuthenticatedPage';
import { CheckoutCompleteLocators } from '@/pages/checkout/complete/CheckoutCompleteLocators';

export class CheckoutCompletePage extends AuthenticatedPage {
  protected readonly path = '/checkout-complete.html';
  readonly ui: CheckoutCompleteLocators;

  constructor(page: Page) {
    super(page);
    this.ui = new CheckoutCompleteLocators(page);
  }

  async waitUntilLoaded(): Promise<void> {
    await this.expectHeading('Checkout: Complete!');
  }

  async backToProducts(): Promise<void> {
    await this.ui.backHomeButton.click();
  }
}
