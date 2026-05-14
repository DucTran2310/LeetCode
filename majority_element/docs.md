Given an array nums of size n, return the majority element.

The majority element is the element that appears more than ⌊n / 2⌋ times. You may assume that the majority element always exists in the array.

Example 1:

Input: nums = [3,2,3]
Output: 3
Example 2:

Input: nums = [2,2,1,1,1,2,2]
Output: 2

=> Mượn hình ảnh "đấu súng"
Duyệt từ đầu, nếu thấy phần tử khác candidate hiện tại → giảm count (cả hai chết).
Nếu count về 0 → chọn candidate mới từ phần tử hiện tại.
Ở cuối, candidate còn sống chính là majority vì nó đông hơn toàn bộ đối thủ gộp lại.

Boyer-Moore Voting
