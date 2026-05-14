You are given a 0-indexed array of integers nums of length n. You are initially positioned at index 0.

Each element nums[i] represents the maximum length of a forward jump from index i. In other words, if you are at index i, you can jump to any index (i + j) where:

0 <= j <= nums[i] and
i + j < n
Return the minimum number of jumps to reach index n - 1. The test cases are generated such that you can reach index n - 1.

Example 1:

Input: nums = [2,3,1,1,4]
Output: 2
Explanation: The minimum number of jumps to reach the last index is 2. Jump 1 step from index 0 to 1, then 3 steps to the last index.
Example 2:

Input: nums = [2,3,0,1,4]
Output: 2

## Tư duy giải thuật (quan trọng)

Bài này khác Jump Game I ở chỗ:

- Jump Game I: **có đến được không?** (true/false)
- Jump Game II: **cần ít nhất bao nhiêu bước?** (số)

### Nguyên lý tham lam (Greedy)

**Không cần thử hết mọi cách.** Thay vào đó:

1. Ở mỗi **bước nhảy**, hãy nhảy đến vị trí **xa nhất có thể** trong phạm vi hiện tại
2. Đếm số lần nhảy

### Các biến cần theo dõi

| Biến | Ý nghĩa | Khởi tạo |
|------|---------|-----------|
| `jumps` | Số lần đã nhảy | 0 |
| `currentEnd` | Giới hạn của lần nhảy hiện tại | 0 |
| `farthest` | Xa nhất có thể đến được từ vùng hiện tại | 0 |

## Minh họa bằng hình ảnh

Ví dụ `[2,3,1,1,4]`:

```
Vùng nhảy 1 (jump=1):
[===|===|===]
 0   1   2   3   4
     ↑   ↑
     (có thể đến 1 hoặc 2)

Từ ô 0: farthest=2 → kết thúc vùng ở ô 2

Vùng nhảy 2 (jump=2):
Trong vùng (0→2), xem xét:
- Ô 1: có thể đến 4
- Ô 2: có thể đến 3

farthest = 4 → kết thúc ở ô 4 ✅
```

---

## So sánh Jump Game I và II

| | Jump Game I | Jump Game II |
|--|-------------|---------------|
| Hỏi | Có đến được không? | Cần ít nhất mấy bước? |
| Trả về | true/false | số |
| Biến | `farthest` | `jumps, currentEnd, farthest` |
| Duyệt | đến n-1 | đến n-2 |

---
