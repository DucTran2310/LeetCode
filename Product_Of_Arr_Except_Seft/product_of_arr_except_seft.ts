function productExceptSelf(nums: number[]): number[] {
  const length = nums.length;
  const result: number[] = new Array(length).fill(1);
  console.log("🚀 ~ productExceptSelf ~ result:", result);

  let leftArrayProduct = 1;
  for (let i = 1; i <= length - 1; i++) {
    leftArrayProduct *= nums[i - 1];
    result[i] *= leftArrayProduct;
  }

  let rightArrayProduct = 1;
  for (let i = length - 1; i >= 0; i--) {
    result[i] *= rightArrayProduct;
    rightArrayProduct *= nums[i];
  }

  return result;
}

// Example usage:
const nums = [1, 2, 3, 4];
const output = productExceptSelf(nums);
console.log(output); // Output: [24, 12, 8, 6]
