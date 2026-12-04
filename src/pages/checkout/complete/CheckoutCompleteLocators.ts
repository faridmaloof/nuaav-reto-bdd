import { PageLocators } from '@/pages/base/PageLocators';

export class CheckoutCompleteLocators extends PageLocators {
  get confirmationHeader() {
    return this.byTestId('complete-header');
  }
  get backHomeButton() {
    return this.byTestId('back-to-products');
  }
}
