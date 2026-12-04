import { expect, type Page } from '@playwright/test';
import type { Credentials } from '@/data/users';
import { BasePage } from '@/pages/base/BasePage';
import { LoginLocators } from '@/pages/login/LoginLocators';

export class LoginPage extends BasePage {
  protected readonly path = '/';
  readonly ui: LoginLocators;

  constructor(page: Page) {
    super(page);
    this.ui = new LoginLocators(page);
  }

  async waitUntilLoaded(): Promise<void> {
    await expect(this.ui.loginButton).toBeVisible();
  }

  async login(credentials: Credentials): Promise<void> {
    await this.ui.usernameInput.fill(credentials.username);
    await this.ui.passwordInput.fill(credentials.password);
    await this.ui.loginButton.click();
  }

  async loginAs(credentials: Credentials): Promise<void> {
    await this.open();
    await this.login(credentials);
  }

}
