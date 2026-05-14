There are n children standing in a line. Each child is assigned a rating value given in the integer array ratings.

You are giving candies to these children subjected to the following requirements:

Each child must have at least one candy.
Children with a higher rating get more candies than their neighbors.
Return the minimum number of candies you need to have to distribute the candies to the children.

Example 1:

Input: ratings = [1,0,2]
Output: 5
Explanation: You can allocate to the first, second and third child with 2, 1, 2 candies respectively.
Example 2:

Input: ratings = [1,2,2]
Output: 4
Explanation: You can allocate to the first, second and third child with 1, 2, 1 candies respectively.
The third child gets 1 candy because it satisfies the above two conditions.

### Yêu cầu

Phát kẹo cho các đứa trẻ thỏa mãn:

Mỗi đứa trẻ có ít nhất 1 cái kẹo
Đứa trẻ có rating cao hơn đứa bên cạnh phải nhận nhiều kẹo hơn đứa đó
Mục tiêu:

Tìm tổng số kẹo tối thiểu cần phát

### Flow xử lý

Bước 1: Khởi tạo
Tạo mảng candies với tất cả phần tử = 1 (mỗi đứa ít nhất 1 kẹo)

Bước 2: Duyệt từ trái sang phải
Xử lý ràng buộc: đứa sau > đứa trước

Nếu ratings[i] > ratings[i-1]:

candies[i] = candies[i-1] + 1

Bước 3: Duyệt từ phải sang trái
Xử lý ràng buộc: đứa trước > đứa sau

Nếu ratings[i] > ratings[i+1]:

candies[i] = max(candies[i], candies[i+1] + 1)

(Lấy max vì phải thỏa mãn cả hai ràng buộc)

Bước 4: Tính tổng
Cộng tất cả giá trị trong candies
