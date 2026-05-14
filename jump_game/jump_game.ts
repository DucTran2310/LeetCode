function canJump(nums: number[]): boolean {
  let farthest = 0;
  let canJump = true;

  for (let i = 0; i < nums.length; i++) {
    if (i > farthest) {
      return false;
    }
    farthest = Math.max(farthest, i + nums[i]);
  }

  return canJump;
}

// Example usage:
const nums1 = [2, 3, 1, 1, 4];
console.log(canJump(nums1)); // Output: true

const nums2 = [3, 2, 1, 0, 4];
console.log(canJump(nums2)); // Output: false
