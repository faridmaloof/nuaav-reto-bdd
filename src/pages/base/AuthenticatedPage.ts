import { expect, type Page } from '@playwright/test';
import { AppHeader } from '@/pages/components/AppHeader';
import { BasePage } from '@/pages/base/BasePage';
export abstract class AuthenticatedPage extends BasePage {
  readonly header: AppHeader;

  constructor(page: Page) {
    super(page);
    this.header = new AppHeader(page);
  }

  async logout(): Promise<void> {
    await this.header.logout();
  }

  protected async expectHeading(headingText: string): Promise<void> {
    await expect(this.header.ui.pageTitle).toHaveText(headingText);
  }
}
