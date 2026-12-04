import { PageLocators } from '@/pages/base/PageLocators';

export class AppHeaderLocators extends PageLocators {
  get pageTitle() {
    return this.byTestId('title');
  }
  get cartLink() {
    return this.byTestId('shopping-cart-link');
  }
  get cartBadge() {
    return this.byTestId('shopping-cart-badge');
  }
  get openMenuButton() {
    return this.page.getByRole('button', { name: 'Open Menu' });
  }
  get logoutLink() {
    return this.byTestId('logout-sidebar-link');
  }
}
