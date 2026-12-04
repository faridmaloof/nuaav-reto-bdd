import { expect, type Page } from '@playwright/test';
import type { DisplayedProduct } from '@/data/products';
import type { SortOrder } from '@/data/sortOrders';
import { parseMoney } from '@/utils/money';
import { AuthenticatedPage } from '@/pages/base/AuthenticatedPage';
import { InventoryLocators } from '@/pages/inventory/catalog/InventoryLocators';

export class InventoryPage extends AuthenticatedPage {
  protected readonly path = '/inventory.html';
  readonly ui: InventoryLocators;

  constructor(page: Page) {
    super(page);
    this.ui = new InventoryLocators(page);
  }

  async waitUntilLoaded(): Promise<void> {
    await this.expectHeading('Products');
    await expect(this.ui.productCards.first()).toBeVisible();
  }

  async addToCart(productName: string): Promise<void> {
    await this.ui.addToCartButton(productName).click();
  }

  async addAllToCart(productNames: readonly string[]): Promise<void> {
    for (const productName of productNames) {
      await this.addToCart(productName);
    }
  }

  async sortBy(order: SortOrder): Promise<void> {
    await this.ui.sortDropdown.selectOption(order.optionValue);
    await expect(this.ui.sortDropdown).toHaveValue(order.optionValue);
    await this.expectToBeOnThisPage();
  }

  async openProductDetails(productName: string): Promise<void> {
    await this.ui.productLink(productName).click();
  }
  async displayedProducts(): Promise<DisplayedProduct[]> {
    const cards = await this.ui.productCards.all();

    return Promise.all(
      cards.map(async (card) => ({
        name: await card.getByTestId('inventory-item-name').innerText(),
        price: parseMoney(await card.getByTestId('inventory-item-price').innerText()),
        imageSource: (await card.getByRole('img').getAttribute('src')) ?? '',
      })),
    );
  }
}
