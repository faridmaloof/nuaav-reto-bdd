import type { Page } from '@playwright/test';
import type { Customer } from '@/data/customers';
import { AuthenticatedPage } from '@/pages/base/AuthenticatedPage';
import { CheckoutInformationLocators } from '@/pages/checkout/information/CheckoutInformationLocators';

export class CheckoutInformationPage extends AuthenticatedPage {
  protected readonly path = '/checkout-step-one.html';
  readonly ui: CheckoutInformationLocators;

  constructor(page: Page) {
    super(page);
    this.ui = new CheckoutInformationLocators(page);
  }

  async waitUntilLoaded(): Promise<void> {
    await this.expectHeading('Checkout: Your Information');
  }

  async fillCustomerInformation(customer: Customer): Promise<void> {
    await this.ui.firstNameInput.fill(customer.firstName);
    await this.ui.lastNameInput.fill(customer.lastName);
    await this.ui.postalCodeInput.fill(customer.postalCode);
  }

  async continue(): Promise<void> {
    await this.ui.continueButton.click();
  }

}
