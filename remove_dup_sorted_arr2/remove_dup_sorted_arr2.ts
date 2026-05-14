/**
 * @param {number[]} nums
 * @return {number}
 * Input: nums = [0,0,1,1,1,1,2,3,3]
Output: 7, nums = [0,0,1,1,2,3,3,_,_]
Explanation: Your function should return k = 7, with the first seven elements of nums being 0, 0, 1, 1, 2, 3 and 3 respectively.
It does not matter what you leave beyond the returned k (hence they are underscores).
 */

function removeDuplicates(nums: number[]): number {
  if (nums.length <= 2) return nums.length;

  let k = 2; // Vì 2 phần tử đầu luôn được giữ

  for (let i = 2; i < nums.length; i++) {
    if (nums[i] !== nums[k - 2]) {
      nums[k] = nums[i];
      k++;
    }
  }

  return k;
}

// Example usage:
const nums = [0, 0, 1, 1, 1, 1, 2, 3, 3];
const k = removeDuplicates(nums);
console.log(k); // Output: 7
console.log(nums.slice(0, k)); // Output: [0, 0, 1, 1, 2, 3, 3]
