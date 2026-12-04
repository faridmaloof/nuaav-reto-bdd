import { expect, type Page } from '@playwright/test';
import { parseMoney } from '@/utils/money';
import { AuthenticatedPage } from '@/pages/base/AuthenticatedPage';
import { ProductDetailLocators } from '@/pages/inventory/product-detail/ProductDetailLocators';

export class ProductDetailPage extends AuthenticatedPage {
  protected readonly path = '/inventory-item.html';
  readonly ui: ProductDetailLocators;

  constructor(page: Page) {
    super(page);
    this.ui = new ProductDetailLocators(page);
  }
  async waitUntilLoaded(): Promise<void> {
    await expect(this.ui.name).toBeVisible();
  }
  async shownProduct(): Promise<{ name: string; price: number; description: string }> {
    return {
      name: await this.ui.name.innerText(),
      price: parseMoney(await this.ui.price.innerText()),
      description: await this.ui.description.innerText(),
    };
  }

}
