function hIndex(citations: number[]): number {
  let countH = 0;
  let citationsSorted = citations.sort((a, b) => b - a);
  for (let i = 0; i < citationsSorted.length; i++) {
    if (citationsSorted[i] >= i + 1) {
      countH++;
    } else {
      break;
    }
  }
  return countH;
}

// Example usage:
const citations = [3, 0, 6, 1, 5];
console.log(hIndex(citations)); // Output: 3
