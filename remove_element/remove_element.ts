function removeElement(nums: number[], val: number): number {
  let k = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== val) {
      nums[k] = nums[i];
      k++;
    }
  }
  return k;
}

// Example usage:
const nums1 = [3, 2, 2, 3];
const val = 3;
const k1 = removeElement(nums1, val);
console.log(k1, nums1.slice(0, k1)); // Output: 2, [2, 2]
