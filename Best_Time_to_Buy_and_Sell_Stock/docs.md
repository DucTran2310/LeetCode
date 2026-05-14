You are given an array prices where prices[i] is the price of a given stock on the ith day.

You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.

Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.

Example 1:

Input: prices = [7,1,5,3,6,4]
Output: 5
Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.
Note that buying on day 2 and selling on day 1 is not allowed because you must buy before you sell.
Example 2:

Input: prices = [7,6,4,3,1]
Output: 0
Explanation: In this case, no transactions are done and the max profit = 0.

### Flow xử lý

Cần theo dõi 2 giá trị:
Biến Ý nghĩa Khởi tạo
minPrice Giá mua thấp nhất đã gặp prices[0] hoặc Infinity
maxProfit Lợi nhuận lớn nhất tìm được 0
Các bước:
Bước 1: Khởi tạo minPrice = giá ngày đầu tiên

Bước 2: Duyệt từng ngày i từ 0 đến hết mảng

Bước 2a: Nếu prices[i] < minPrice:

Cập nhật minPrice = prices[i] (đây là ngày mua tiềm năng tốt hơn)

Bước 2b: Tính lợi nhuận nếu bán hôm nay:

profit = prices[i] - minPrice

Bước 2c: Nếu profit > maxProfit:

Cập nhật maxProfit = profit

Bước 3: Trả về maxProfit
