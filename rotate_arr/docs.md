Given an integer array nums, rotate the array to the right by k steps, where k is non-negative.

Example 1:

Input: nums = [1,2,3,4,5,6,7], k = 3
Output: [5,6,7,1,2,3,4]
Explanation:
rotate 1 steps to the right: [7,1,2,3,4,5,6]
rotate 2 steps to the right: [6,7,1,2,3,4,5]
rotate 3 steps to the right: [5,6,7,1,2,3,4]
Example 2:

Input: nums = [-1,-100,3,99], k = 2
Output: [3,99,-1,-100]
Explanation:
rotate 1 steps to the right: [99,-1,-100,3]
rotate 2 steps to the right: [3,99,-1,-100]

## Quan sát quan trọng

Nếu k = n (n là độ dài mảng) → mảng trở về như cũ.

Nếu k > n → xoay k bước cũng giống xoay k % n bước.

Ví dụ: n=7, k=10 → xoay 10 bước = xoay 3 bước (vì 10 % 7 = 3)

## => Có 2 cách làm

C1: sinh mảng phụ => ráp vào
=> Đặt phần tử thứ i của mảng gốc vào vị trí (i + k) % n của mảng mới

C2 Đảo mảng
Đảo toàn bộ mảng
→ Kéo B về đầu, A về cuối (nhưng cả hai đang bị lộn ngược)

Đảo B
→ Chỉnh B lại đúng thứ tự

Đảo A
→ Chỉnh A lại đúng thứ tự

Kết quả: B đứng trước A, mọi thứ đúng thứ tự.

Mẹo ghi nhớ siêu đơn giản
Đảo toàn bộ → đảo từng đoạn
Như kéo một đoạn dây thừng, bẻ đôi, rồi xoay từng nửa cho xuôi.
