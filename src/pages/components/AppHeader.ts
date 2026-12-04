import { expect, type Page } from '@playwright/test';
import { AppHeaderLocators } from '@/pages/components/AppHeaderLocators';
export class AppHeader {
  readonly ui: AppHeaderLocators;

  constructor(page: Page) {
    this.ui = new AppHeaderLocators(page);
  }

  async openCart(): Promise<void> {
    await this.ui.cartLink.click();
  }

  async logout(): Promise<void> {
    await this.ui.openMenuButton.click();
    await expect(this.ui.logoutLink).toBeVisible({ timeout: 10_000 });
    await this.ui.logoutLink.click();
  }
  async expectCartCount(expectedItems: number): Promise<void> {
    if (expectedItems === 0) {
      await expect(this.ui.cartBadge).toHaveCount(0);
    } else {
      await expect(this.ui.cartBadge).toHaveText(String(expectedItems));
    }
  }
}
