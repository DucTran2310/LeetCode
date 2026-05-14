function majorityElement(nums: number[]): number {
  let count = 0;
  let candidate = 0;

  for (const num of nums) {
    if (count === 0) {
      candidate = num;
    }
    count += num === candidate ? 1 : -1;
  }

  return candidate;
}

const numArr = [2, 2, 1, 1, 1, 2, 2];
const numArr2 = [3, 2, 3];

console.log(majorityElement(numArr)); // Output: 2
console.log(majorityElement(numArr2)); // Output: 3
