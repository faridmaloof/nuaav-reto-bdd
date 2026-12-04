import type { Page } from '@playwright/test';
import { parseMoney, type OrderTotals } from '@/utils/money';
import { AuthenticatedPage } from '@/pages/base/AuthenticatedPage';
import { CheckoutOverviewLocators } from '@/pages/checkout/overview/CheckoutOverviewLocators';

export class CheckoutOverviewPage extends AuthenticatedPage {
  protected readonly path = '/checkout-step-two.html';
  readonly ui: CheckoutOverviewLocators;

  constructor(page: Page) {
    super(page);
    this.ui = new CheckoutOverviewLocators(page);
  }

  async waitUntilLoaded(): Promise<void> {
    await this.expectHeading('Checkout: Overview');
  }

  async itemNames(): Promise<string[]> {
    return this.ui.itemNames.allInnerTexts();
  }

  async totalsShown(): Promise<OrderTotals> {
    return {
      itemTotal: parseMoney(await this.ui.itemTotalLabel.innerText()),
      tax: parseMoney(await this.ui.taxLabel.innerText()),
      total: parseMoney(await this.ui.totalLabel.innerText()),
    };
  }

  async finish(): Promise<void> {
    await this.ui.finishButton.click();
  }

}
