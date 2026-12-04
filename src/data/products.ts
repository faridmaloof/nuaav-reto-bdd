import { TEST_DATA } from '@/data/testData';

export interface Product {
  readonly name: string;
  readonly price: number;
}

export interface DisplayedProduct {
  name: string;
  price: number;
  imageSource: string;
}

export const BACKPACK = TEST_DATA.products.backpack;
export const CATALOGUE: readonly Product[] = Object.values(TEST_DATA.products);
