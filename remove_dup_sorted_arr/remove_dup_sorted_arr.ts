/**
 * @param {number[]} nums
 * @return {number}
 * Input: nums = [0,0,1,1,1,2,2,3,3,4]
Output: 5, nums = [0,1,2,3,4,_,_,_,_,_]
Explanation: Your function should return k = 5, with the first five elements of nums being 0, 1, 2, 3, and 4 respectively.
It does not matter what you leave beyond the returned k (hence they are underscores).
 */
var removeDuplicates = function (nums: number[]): number {
  if (nums.length === 0) return 0;

  let k = 0; // pointer for the last unique element

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] !== nums[k]) {
      k++;
      nums[k] = nums[i];
    }
  }

  return k + 1;
};

const nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4];
const k = removeDuplicates(nums);
console.log(k, nums.slice(0, k)); // Output: 5, [0, 1, 2, 3, 4]
