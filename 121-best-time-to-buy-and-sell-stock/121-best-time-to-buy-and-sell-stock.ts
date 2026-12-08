function maxProfit(prices: number[]): number {
  const len = prices.length;
  let small = prices[0];
  let maxProfit = 0;

  for (let i = 1; i < len; i++) {
    let cost = prices[i] - small;
    maxProfit = Math.max(maxProfit, cost)
    small = Math.min(small, prices[i])
  }

  return maxProfit;
}

console.log(maxProfit([7, 1, 5, 3, 6, 4])); // 5
console.log(maxProfit([7, 6, 4, 3, 1])); // 0
