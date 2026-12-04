import { TEST_DATA } from '@/data/testData';

export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export const VALID_CUSTOMER: Customer = TEST_DATA.customer;
