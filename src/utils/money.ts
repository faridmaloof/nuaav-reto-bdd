import { TEST_DATA } from '@/data/testData';

export const SALES_TAX_RATE = TEST_DATA.pricing.salesTaxRate;

export interface OrderTotals {
  itemTotal: number;
  tax: number;
  total: number;
}
export function parseMoney(text: string): number {
  const match = text.match(/\$(\d+(?:\.\d{1,2})?)/);
  if (!match?.[1]) {
    throw new Error(`No money amount found in "${text}"`);
  }
  return Number(match[1]);
}
export function calculateOrderTotals(prices: readonly number[]): OrderTotals {
  const itemTotalInCents = prices.reduce((sum, price) => sum + Math.round(price * 100), 0);
  const taxInCents = Math.round(itemTotalInCents * SALES_TAX_RATE);

  return {
    itemTotal: itemTotalInCents / 100,
    tax: taxInCents / 100,
    total: (itemTotalInCents + taxInCents) / 100,
  };
}
