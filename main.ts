// 1Topshiriq
// 1.
function identity<T>(arg: T): T {
  return arg;
}
// 2.
function getFirstElement<T>(arr: T[]): T | undefined {
  return arr[0];
}
// 3.
function getLastElement<T>(arr: T[]): T | undefined {
  return arr[arr.length - 1];
}
// 4.
interface KeyValue<K, V> {
  key: K;
  value: V;
}
const myObject: KeyValue<string, number> = {
  key: "yosh",
  value: 25
};
// 5.
interface Lengthwise {
  length: number;
}
function printLength<T extends Lengthwise>(arg: T): void {
  console.log(`Uzunligi: ${arg.length}`);
}
// 6. 
function findMinNumber(arr: number[]): number | undefined {
  if (arr.length === 0) return undefined;
  return Math.min(...arr);
}
// 2.Topshiriq
// 1.
function mergeObjects<T extends object, U extends object>(obj1: T, obj2: U): T & U {
  return { ...obj1, ...obj2 };
}
// 2.
function sortArray<T extends number | string>(arr: T[]): T[] {
  return [...arr].sort((a, b) => {
    if (typeof a === "number" && typeof b === "number") return a - b;
    return String(a).localeCompare(String(b));
  });
}
// 3. 
interface DBItem {
  id: number;
}
class SimpleCRUD<T extends DBItem> {
  private data: T[] = [];

  create(item: T): void { this.data.push(item); }
  readAll(): T[] { return this.data; }

  update(id: number, updatedItem: Partial<T>): void {
    const index = this.data.findIndex(item => item.id === id);
    if (index !== -1) {
      this.data[index] = { ...this.data[index], ...updatedItem } as T;
    }
  }

  delete(id: number): void {
    this.data = this.data.filter(item => item.id !== id);
  }
}
// 4. 
class ArrayManager<T> {
  private items: T[] = [];

  add(item: T): void { this.items.push(item); }
  remove(index: number): void { this.items.splice(index, 1); }
  getLength(): number { return this.items.length; }
}
// 5.
function processValue<T extends number | string>(val: T): void {
  console.log("Qiymat:", val);
}
// 6.
function removeDuplicates<T>(arr: T[]): T[] {
  return Array.from(new Set(arr));
}
// 3.Topshiriq
// 1.
class KeyValueStore<K, V> {
  private store = new Map<K, V>();

  add(key: K, value: V): void { this.store.set(key, value); }
  get(key: K): V | undefined { return this.store.get(key); }
}
// 2.
class Stack<T> {
  private items: T[] = [];

  push(item: T): void { this.items.push(item); }
  pop(): T | undefined { return this.items.pop(); }
  peek(): T | undefined { return this.items[this.items.length - 1]; }
  isEmpty(): boolean { return this.items.length === 0; }
}
// 3.
function groupBy<T, K extends string | number | symbol>(arr: T[], keySelector: (item: T) => K): Record<K, T[]> {
  return arr.reduce((result, item) => {
    const key = keySelector(item);
    if (!result[key]) result[key] = [];
    result[key].push(item);
    return result;
  }, {} as Record<K, T[]>);
}
// 4. 
function mergePairs<K1, V1, K2, V2>(p1: { key: K1, value: V1 }, p2: { key: K2, value: V2 }) {
  return {
    keys: [p1.key, p2.key],
    values: [p1.value, p2.value]
  };
}
// 5. 
class LimitedArray<T> {
  private items: T[] = [];
  constructor(private maxLength: number) { }

  add(item: T): void {
    if (this.items.length >= this.maxLength) {
      throw new Error("Xatolik: Maksimal uzunlikdan oshib ketdi!");
    }
    this.items.push(item);
  }

}
//4.Topshiriq
// 1. 
class Queue<T> {
  private items: T[] = [];

  enqueue(item: T): void { this.items.push(item); }
  dequeue(): T | undefined { return this.items.shift(); }
  peek(): T | undefined { return this.items[0]; }
  isEmpty(): boolean { return this.items.length === 0; }
}
// 2. 
interface NestedObject<T> {
  id: string;
  data: T;
  children?: NestedObject<T>[];
}

// 3. 
function filterByType<T>(arr: any[], type: string): T[] {
  return arr.filter(item => typeof item === type);
}

// 4. 
function uniqueElements<T>(arr: T[]): T[] {
  return [...new Set(arr)];
}
// 5.
class CustomMap<T extends string, U extends number> {
  private map = new Map<T, U>();

  set(key: T, value: U): void { this.map.set(key, value); }
  get(key: T): U | undefined { return this.map.get(key); }
}