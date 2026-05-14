class RandomizedSet {
  private set: Set<number>;

  constructor() {
    this.set = new Set<number>();
  }

  insert(val: number): boolean {
    if (this.set.has(val)) {
      return false;
    }
    this.set.add(val);
    return true;
  }

  remove(val: number): boolean {
    if (!this.set.has(val)) {
      return false;
    }
    this.set.delete(val);
    return true;
  }

  getRandom(): number {
    const arr = Array.from(this.set);
    const randomIndex = Math.floor(Math.random() * arr.length);
    return arr[randomIndex];
  }
}

// Example usage:
const randomizedSet = new RandomizedSet();
console.log(randomizedSet.insert(1)); // true
console.log(randomizedSet.insert(2)); // true
console.log(randomizedSet.insert(1)); // false
console.log(randomizedSet.getRandom()); // 1 or 2
console.log(randomizedSet.remove(1)); // true
console.log(randomizedSet.getRandom()); // 2
