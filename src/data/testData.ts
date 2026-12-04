import data from '../../test-data/default.json';

export interface TestData {
  users: Record<'standard' | 'performanceGlitch', { username: string; password: string }>;
  products: Record<'backpack' | 'bikeLight' | 'boltTShirt' | 'fleeceJacket' | 'onesie' | 'redTShirt', { name: string; price: number }>;
  customer: { firstName: string; lastName: string; postalCode: string };
  messages: {
    login: { invalidCredentials: string; lockedOut: string; protectedPage: string };
    checkout: { firstNameRequired: string; lastNameRequired: string; postalCodeRequired: string };
    orderConfirmation: string;
  };
  pricing: { salesTaxRate: number };
  performance: { loginToCatalogueMs: number; hardWaitMs: number };
  sorting: Record<string, { label: string; optionValue: string; key: string; descending: boolean }>;
}

export const TEST_DATA: TestData = data;
