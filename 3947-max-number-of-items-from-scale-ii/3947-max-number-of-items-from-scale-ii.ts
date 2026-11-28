function maximumSaleItems(items: number[][], budget: number): number {
  const frequency = Array<number>(items.length + 1).fill(0);
  for (const [factor] of items) frequency[factor]++;

  const gainByFactor = Array<number>(items.length + 1).fill(0);
  for (let factor = 1; factor <= items.length; factor++) {
    let eligible = 0;
    for (let multiple = factor; multiple <= items.length; multiple += factor) {
      eligible += frequency[multiple];
    }
    gainByFactor[factor] = eligible - 1;
  }

  const boostedItems: Array<[number, number]> = [];
  for (const [factor, price] of items) {
    boostedItems.push([price, gainByFactor[factor]]);
  }

  const cheapestPrice = items.reduce(
    (cheapest, [, price]) => Math.min(cheapest, price),
    Infinity
  );
  boostedItems.sort((a, b) => a[0] - b[0]);

  let boostedCount = 0;
  for (const [price, available] of boostedItems) {
    if (price > 2 * cheapestPrice) break;

    const copies = Math.min(available, Math.floor(budget / price));
    boostedCount += copies;
    budget -= copies * price;
  }

  return 2 * boostedCount + Math.floor(budget / cheapestPrice);
}

console.log(
  maximumSaleItems(
    [
      [1, 6],
      [2, 4],
      [3, 5],
    ],
    19
  )
); // 5
