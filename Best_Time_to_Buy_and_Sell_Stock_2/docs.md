You are given an integer array prices where prices[i] is the price of a given stock on the ith day.

On each day, you may decide to buy and/or sell the stock. You can only hold at most one share of the stock at any time. However, you can sell and buy the stock multiple times on the same day, ensuring you never hold more than one share of the stock.

Find and return the maximum profit you can achieve.

Example 1:

Input: prices = [7,1,5,3,6,4]
Output: 7
Explanation: Buy on day 2 (price = 1) and sell on day 3 (price = 5), profit = 5-1 = 4.
Then buy on day 4 (price = 3) and sell on day 5 (price = 6), profit = 6-3 = 3.
Total profit is 4 + 3 = 7.
Example 2:

Input: prices = [1,2,3,4,5]
Output: 4
Explanation: Buy on day 1 (price = 1) and sell on day 5 (price = 5), profit = 5-1 = 4.
Total profit is 4.
Example 3:

Input: prices = [7,6,4,3,1]
Output: 0
Explanation: There is no way to make a positive profit, so we never buy the stock to achieve the maximum profit of 0.

### Điểm khác biệt cốt lõi

Bài **122. Best Time to Buy and Sell Stock II** khác với bài 121 ở điểm quan trọng:

## Điểm khác biệt cốt lõi

| Bài 121 | Bài 122 |
|---------|---------|
| Chỉ được **mua 1 lần, bán 1 lần** | Được **mua/bán nhiều lần** |
| Tối đa 1 giao dịch | Không giới hạn số giao dịch |
| Lợi nhuận = 1 khoảng cách lớn nhất | Lợi nhuận = tổng các khoảng lợi |

**Ràng buộc mới:** Trước khi mua tiếp, phải **bán hết** cổ phiếu đang có (không được nắm giữ nhiều cổ phiếu cùng lúc)

---

## Ví dụ minh họa

```
prices = [7,1,5,3,6,4]

Bài 121: Mua 1, bán 6 → lợi nhuận 5
Bài 122: Mua 1, bán 5 (lãi 4) + mua 3, bán 6 (lãi 3) → tổng 7
```

---

## Tư duy thuật toán

### Cách nghĩ sai

"Tìm mỗi đáy và mỗi đỉnh" → phức tạp, dễ sai

### Cách nghĩ đúng (quan trọng)

**Nguyên lý:** Nếu giá hôm sau **cao hơn** hôm nay, ta có thể:

- Mua hôm nay
- Bán hôm sau
- Lãi = `prices[i+1] - prices[i]`

## So sánh bài 121 vs 122

| | Bài 121 | Bài 122 |
|--|---------|---------|
| **Công thức** | `max(prices[i] - minPrice)` | `sum(max(0, prices[i] - prices[i-1]))` |
| **Biến cần theo dõi** | minPrice, maxProfit | Chỉ maxProfit |
| **Duyệt** | Từ 0 → n-1 | Từ 1 → n-1 |
| **Độ phức tạp** | O(n) | O(n) |

---

## Tóm tắt tư duy

| Nghĩ sai | Nghĩ đúng |
|----------|-----------|
| Phải tìm đáy và đỉnh | Chỉ cần cộng dồn chênh lệch dương |
| Cần phức tạp hóa | **Mỗi lần giá lên là có lãi** |
| Phân tích nhiều giao dịch | Giao dịch nhiều = tổng các bước nhỏ |

**Nguyên lý then chốt:**
> Nếu được phép giao dịch nhiều lần, lợi nhuận tối đa chính là **tổng của tất cả các khoảng tăng giá** (dù nhỏ).
