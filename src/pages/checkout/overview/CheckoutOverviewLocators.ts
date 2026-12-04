import { PageLocators } from '@/pages/base/PageLocators';

export class CheckoutOverviewLocators extends PageLocators {
  get itemNames() {
    return this.byTestId('inventory-item-name');
  }
  get itemTotalLabel() {
    return this.byTestId('subtotal-label');
  }
  get taxLabel() {
    return this.byTestId('tax-label');
  }
  get totalLabel() {
    return this.byTestId('total-label');
  }
  get finishButton() {
    return this.byTestId('finish');
  }
}
