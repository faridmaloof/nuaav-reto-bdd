import type { Customer } from '@/data/customers';
import type { CartPage } from '@/pages/cart/CartPage';
import type { CheckoutInformationPage } from '@/pages/checkout/information/CheckoutInformationPage';
import type { CheckoutOverviewPage } from '@/pages/checkout/overview/CheckoutOverviewPage';
import type { InventoryPage } from '@/pages/inventory/catalog/InventoryPage';

export class CheckoutFlow {
  constructor(
    private readonly inventory: InventoryPage,
    private readonly cart: CartPage,
    private readonly checkoutInformation: CheckoutInformationPage,
    private readonly checkoutOverview: CheckoutOverviewPage,
  ) {}

  async goToCheckoutForm(): Promise<void> {
    await this.inventory.header.openCart();
    await this.cart.waitUntilLoaded();
    await this.cart.proceedToCheckout();
    await this.checkoutInformation.waitUntilLoaded();
  }

  async goToOrderOverview(customer: Customer): Promise<void> {
    await this.goToCheckoutForm();
    await this.checkoutInformation.fillCustomerInformation(customer);
    await this.checkoutInformation.continue();
    await this.checkoutOverview.waitUntilLoaded();
  }
}
