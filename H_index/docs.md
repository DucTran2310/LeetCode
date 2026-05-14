Given an array of integers citations where citations[i] is the number of citations a researcher received for their ith paper, return the researcher's h-index.

According to the definition of h-index on Wikipedia: The h-index is defined as the maximum value of h such that the given researcher has published at least h papers that have each been cited at least h times.

Example 1:

Input: citations = [3,0,6,1,5]
Output: 3
Explanation: [3,0,6,1,5] means the researcher has 5 papers in total and each of them had received 3, 0, 6, 1, 5 citations respectively.
Since the researcher has 3 papers with at least 3 citations each and the remaining two with no more than 3 citations each, their h-index is 3.
Example 2:

Input: citations = [1,3,1]
Output: 1

### Định nghĩa h-index (câu then chốt)

h là số lớn nhất sao cho:
có ít nhất h bài báo, mỗi bài có ít nhất h trích dẫn.

### Phân tích

Ý tưởng:

Sắp xếp mảng giảm dần (cao → thấp)

Duyệt từ đầu:

Ở vị trí i (từ 0), paper thứ i+1 có số trích dẫn citations[i]

Nếu citations[i] >= i+1 → có thể đạt h = i+1

Nếu không → dừng lại
