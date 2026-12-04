import { expect, type Page } from '@playwright/test';

export abstract class BasePage {
  protected abstract readonly path: string;

  constructor(protected readonly page: Page) {}
  abstract waitUntilLoaded(): Promise<void>;

  async open(): Promise<void> {
    await this.page.goto(this.path);
    await this.waitUntilLoaded();
  }

  async expectToBeOnThisPage(): Promise<void> {
    const escapedPath = this.path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    await expect(this.page).toHaveURL(new RegExp(`${escapedPath}(\\?.*)?$`));
  }
}
