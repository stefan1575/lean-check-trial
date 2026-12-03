export function total(prices: number[], taxRate: number): number {
  const sum = prices.reduce((a, b) => a + b, 0);
  return Math.round(sum * (1 + taxRate) * 100) / 100;
}
