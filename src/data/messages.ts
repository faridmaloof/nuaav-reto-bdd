import { TEST_DATA } from '@/data/testData';

export const LOGIN_ERRORS = {
  ...TEST_DATA.messages.login,
  protectedPage: (path: string) => TEST_DATA.messages.login.protectedPage.replace('{path}', path),
} as const;

export const CHECKOUT_ERRORS = TEST_DATA.messages.checkout;

export const ORDER_CONFIRMATION = TEST_DATA.messages.orderConfirmation;
