import type { Locator } from '@playwright/test';
import { PageLocators } from '@/pages/base/PageLocators';

export class CartLocators extends PageLocators {
  get cartItems() {
    return this.byTestId('inventory-item');
  }
  get itemNames() {
    return this.byTestId('inventory-item-name');
  }
  get checkoutButton() {
    return this.byTestId('checkout');
  }
  removeButton(productName: string): Locator {
    return this.cartItems.filter({ hasText: productName }).getByRole('button', { name: 'Remove' });
  }
}
