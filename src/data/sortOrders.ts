import { TEST_DATA } from '@/data/testData';

import type { Product } from '@/data/products';

export interface SortOrder {
  label: string;
  optionValue: string;
  key: string;
  descending: boolean;
}

export const ALL_SORT_ORDERS: readonly SortOrder[] = Object.values(TEST_DATA.sorting);

export function expectedProductOrder(products: readonly Product[], order: SortOrder): Product[] {
  const compare = order.key === 'name'
    ? (first: Product, second: Product) => first.name.localeCompare(second.name, 'en')
    : order.key === 'price'
      ? (first: Product, second: Product) => first.price - second.price
      : undefined;

  if (!compare) throw new Error(`Unsupported sort key: ${order.key}`);

  return [...products].sort((first, second) => {
    const result = compare(first, second);
    return order.descending ? -result : result;
  });
}
