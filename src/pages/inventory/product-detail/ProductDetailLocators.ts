import { PageLocators } from '@/pages/base/PageLocators';

export class ProductDetailLocators extends PageLocators {
  private get details() {
    return this.page.locator('.inventory_details');
  }

  get name() {
    return this.details.getByTestId('inventory-item-name');
  }
  get description() {
    return this.details.getByTestId('inventory-item-desc');
  }
  get price() {
    return this.details.getByTestId('inventory-item-price');
  }
}
