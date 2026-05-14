/**
 Do not return anything, modify nums in-place instead.
 */
function rotate(nums: number[], k: number): void {
  //reverse the whole array

  const n = nums.length;
  k = k % n; // Handle cases where k is greater than n

  const reverse = (start: number, end: number) => {
    while (start < end) {
      [nums[start], nums[end]] = [nums[end], nums[start]];
      start++;
      end--;
    }
  };

  reverse(0, n - 1); // Reverse the entire array
  reverse(0, k - 1); // Reverse the first k elements
  reverse(k, n - 1); // Reverse the remaining n-k elements
}

// Example usage:
const arr = [1, 2, 3, 4, 5, 6, 7];
const n = 3;
rotate(arr, n);
console.log(arr); // Output: [5, 6, 7, 1, 2, 3, 4]

const arr2 = [-1, -100, 3, 99];
const n2 = 2;
//[-1, -100, 3, 99] -> [99, 3, -100, -1] -> [3, 99, -100, -1] -> [3, 99, -1, -100]

rotate(arr2, n2);
console.log(arr2); // Output: [3, 99, -1, -100]
