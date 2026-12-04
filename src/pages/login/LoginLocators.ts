import { PageLocators } from '@/pages/base/PageLocators';

export class LoginLocators extends PageLocators {
  get usernameInput() {
    return this.byTestId('username');
  }
  get passwordInput() {
    return this.byTestId('password');
  }
  get loginButton() {
    return this.byTestId('login-button');
  }
  get errorBanner() {
    return this.byTestId('error');
  }
}
