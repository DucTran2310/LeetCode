Given an integer array nums and an integer val, remove all occurrences of val in nums in-place. The order of the elements may be changed. Then return the number of elements in nums which are not equal to val.

Consider the number of elements in nums which are not equal to val be k, to get accepted, you need to do the following things:

Change the array nums such that the first k elements of nums contain the elements which are not equal to val. The remaining elements of nums are not important as well as the size of nums.
Return k.

Ban đầu:  [3, 2, 2, 3]
          ↑
          k=0, i=0 → nums[0]=3 (bỏ qua)

Bước 2:   [3, 2, 2, 3]
             ↑  ↑
             i=1, k=0 → gán nums[0]=2
          [2, 2, 2, 3]
             ↑
             k=1

Bước 3:   [2, 2, 2, 3]
                ↑  ↑
                i=2, k=1 → gán nums[1]=2
          [2, 2, 2, 3]
                ↑
                k=2

Bước 4:   [2, 2, 2, 3]
                   ↑  ↑
                   i=3, k=2 → nums[3]=3 (bỏ qua)

Kết quả:  [2, 2, 2, 3] → 2 phần tử đầu là [2, 2]
          └──k──┘

Dùng 2 con trỏ,
Một con trỏ i để duyệt mảng.
Một con trỏ k để ghi nhận vị trí sẽ đặt phần tử khác val.
