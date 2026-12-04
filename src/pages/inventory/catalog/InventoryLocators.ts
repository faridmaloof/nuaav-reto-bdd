import type { Locator } from '@playwright/test';
import { PageLocators } from '@/pages/base/PageLocators';

export class InventoryLocators extends PageLocators {
  get productCards() {
    return this.byTestId('inventory-item');
  }
  get sortDropdown() {
    return this.byTestId('product-sort-container');
  }

  productCard(productName: string): Locator {
    return this.productCards.filter({ hasText: productName });
  }
  addToCartButton(productName: string): Locator {
    return this.productCard(productName).getByRole('button', { name: 'Add to cart' });
  }
  removeButton(productName: string): Locator {
    return this.productCard(productName).getByRole('button', { name: 'Remove' });
  }
  productLink(productName: string): Locator {
    return this.productCard(productName).getByTestId('inventory-item-name');
  }
}
