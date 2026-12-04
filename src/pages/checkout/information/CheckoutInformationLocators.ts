import { PageLocators } from '@/pages/base/PageLocators';

export class CheckoutInformationLocators extends PageLocators {
  get firstNameInput() {
    return this.byTestId('firstName');
  }
  get lastNameInput() {
    return this.byTestId('lastName');
  }
  get postalCodeInput() {
    return this.byTestId('postalCode');
  }
  get continueButton() {
    return this.byTestId('continue');
  }
  get errorBanner() {
    return this.byTestId('error');
  }
}
