function maxProfit(prices: number[]): number {
  let minPrice = prices[0];
  let maxProfit = 0;

  for (let i = 0; i < prices.length; i++) {
    if (prices[i] < minPrice) {
      console.log("RUNNN");
      minPrice = prices[i];
      console.log("🚀 ~ maxProfit ~ minPrice:", minPrice);
    }
    let profit = prices[i] - minPrice;
    console.log("🚀 ~ maxProfit ~ profit:", profit);
    if (profit > maxProfit) {
      maxProfit = profit;
    }
  }
  return maxProfit;
}

// Example usage:
const prices = [7, 1, 5, 3, 6, 4];
console.log(maxProfit(prices)); // Output: 5 (buy at 1 and sell at 6)
