function jump(nums: number[]): number {
  let jumps = 0; // Số lần nhảy
  let currentEnd = 0; // Vị trí kết thúc của bước nhảy hiện tại
  let farthest = 0; // Vị trí xa nhất có thể nhảy đến từ bước nhảy hiện tại

  for (let i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]); // Cập nhật vị trí xa nhất có thể nhảy đến

    if (i === currentEnd) {
      // Nếu đã đến vị trí kết thúc của bước nhảy hiện tại
      jumps++; // Tăng số lần nhảy
      currentEnd = farthest; // Cập nhật vị trí kết thúc cho bước nhảy tiếp theo
    }
  }

  return jumps;
}
