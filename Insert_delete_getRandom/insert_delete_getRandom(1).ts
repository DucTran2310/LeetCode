class RandomizedSet1 {
  private map: Map<number, number>; // value -> index trong array
  private arr: number[]; // lưu các giá trị

  constructor() {
    this.map = new Map();
    this.arr = [];
  }

  insert(val: number): boolean {
    if (this.map.has(val)) return false;

    this.map.set(val, this.arr.length);
    this.arr.push(val);
    return true;
  }

  remove(val: number): boolean {
    if (!this.map.has(val)) return false;

    // Lấy index của phần tử cần xóa
    const indexToRemove = this.map.get(val)!;
    const lastValue = this.arr[this.arr.length - 1];

    // Đưa phần tử cuối lên vị trí cần xóa
    this.arr[indexToRemove] = lastValue;
    this.map.set(lastValue, indexToRemove);

    // Xóa phần tử cuối
    this.arr.pop();
    this.map.delete(val);

    return true;
  }

  getRandom(): number {
    const randomIndex = Math.floor(Math.random() * this.arr.length);
    return this.arr[randomIndex];
  }
}
