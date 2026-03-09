(function () {
  function getComparable(item, key) {
    if (!key) return item;
    return item[key];
  }

  class Queue {
    constructor(items = []) {
      this.items = [...items];
    }

    enqueue(item) {
      this.items.push(item);
    }

    dequeue() {
      return this.items.length ? this.items.shift() : null;
    }

    toArray() {
      return [...this.items];
    }
  }

  class Stack {
    constructor(items = []) {
      this.items = [...items];
    }

    push(item) {
      this.items.push(item);
    }

    pop() {
      return this.items.length ? this.items.pop() : null;
    }

    toArray() {
      return [...this.items];
    }
  }

  class Deque {
    constructor(items = []) {
      this.items = [...items];
    }

    addFront(item) {
      this.items.unshift(item);
    }

    addRear(item) {
      this.items.push(item);
    }

    removeFront() {
      return this.items.length ? this.items.shift() : null;
    }

    removeRear() {
      return this.items.length ? this.items.pop() : null;
    }

    toArray() {
      return [...this.items];
    }
  }

  class PriorityQueue {
    constructor(items = []) {
      this.heap = [];
      items.forEach((item) => this.enqueue(item.value, item.priority));
    }

    enqueue(value, priority) {
      const node = { value, priority };
      this.heap.push(node);
      this.bubbleUp(this.heap.length - 1);
    }

    dequeue() {
      if (!this.heap.length) return null;
      const top = this.heap[0];
      const last = this.heap.pop();
      if (this.heap.length && last) {
        this.heap[0] = last;
        this.bubbleDown(0);
      }
      return top;
    }

    bubbleUp(index) {
      let current = index;
      while (current > 0) {
        const parent = Math.floor((current - 1) / 2);
        if (this.heap[parent].priority <= this.heap[current].priority) break;
        [this.heap[parent], this.heap[current]] = [this.heap[current], this.heap[parent]];
        current = parent;
      }
    }

    bubbleDown(index) {
      let current = index;
      while (true) {
        const left = current * 2 + 1;
        const right = current * 2 + 2;
        let smallest = current;

        if (left < this.heap.length && this.heap[left].priority < this.heap[smallest].priority) {
          smallest = left;
        }

        if (right < this.heap.length && this.heap[right].priority < this.heap[smallest].priority) {
          smallest = right;
        }

        if (smallest === current) break;
        [this.heap[current], this.heap[smallest]] = [this.heap[smallest], this.heap[current]];
        current = smallest;
      }
    }

    toArray() {
      return [...this.heap];
    }
  }

  class HashTable {
    constructor(size = 23) {
      this.size = size;
      this.buckets = Array.from({ length: size }, () => []);
    }

    hash(key) {
      let total = 0;
      for (let i = 0; i < key.length; i++) {
        total = (total * 31 + key.charCodeAt(i)) % this.size;
      }
      return total;
    }

    set(key, value) {
      const index = this.hash(key);
      const bucket = this.buckets[index];
      const existing = bucket.find((pair) => pair[0] === key);
      if (existing) {
        existing[1] = value;
        return;
      }
      bucket.push([key, value]);
    }

    get(key) {
      const bucket = this.buckets[this.hash(key)];
      const pair = bucket.find((entry) => entry[0] === key);
      return pair ? pair[1] : null;
    }

    toArray() {
      return this.buckets.flat().map((entry) => entry[1]);
    }
  }

  class LinkedListNode {
    constructor(value) {
      this.value = value;
      this.next = null;
    }
  }

  class LinkedList {
    constructor() {
      this.head = null;
      this.tail = null;
    }

    insertAtHead(value) {
      const node = new LinkedListNode(value);
      node.next = this.head;
      this.head = node;
      if (!this.tail) {
        this.tail = node;
      }
    }

    insertAtTail(value) {
      const node = new LinkedListNode(value);
      if (!this.head) {
        this.head = node;
        this.tail = node;
        return;
      }
      this.tail.next = node;
      this.tail = node;
    }

    delete(value) {
      if (!this.head) return false;

      if (this.head.value === value) {
        this.head = this.head.next;
        if (!this.head) this.tail = null;
        return true;
      }

      let prev = this.head;
      let curr = this.head.next;
      while (curr) {
        if (curr.value === value) {
          prev.next = curr.next;
          if (curr === this.tail) {
            this.tail = prev;
          }
          return true;
        }
        prev = curr;
        curr = curr.next;
      }
      return false;
    }

    search(value) {
      let curr = this.head;
      while (curr) {
        if (curr.value === value) return curr;
        curr = curr.next;
      }
      return null;
    }

    reverse() {
      let prev = null;
      let curr = this.head;
      this.tail = this.head;

      while (curr) {
        const next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
      }
      this.head = prev;
    }

    hasCycle() {
      let slow = this.head;
      let fast = this.head;
      while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow === fast) return true;
      }
      return false;
    }

    createCycleForDemo() {
      if (this.head && this.tail) {
        this.tail.next = this.head;
      }
    }

    toArray(limit = 50) {
      const arr = [];
      let curr = this.head;
      let count = 0;
      while (curr && count < limit) {
        arr.push(curr.value);
        curr = curr.next;
        count += 1;
      }
      return arr;
    }
  }

  function mergeSort(arr, key) {
    if (arr.length <= 1) return arr;
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid), key);
    const right = mergeSort(arr.slice(mid), key);
    return merge(left, right, key);
  }

  function merge(left, right, key) {
    const output = [];
    let i = 0;
    let j = 0;
    while (i < left.length && j < right.length) {
      if (getComparable(left[i], key) <= getComparable(right[j], key)) {
        output.push(left[i]);
        i += 1;
      } else {
        output.push(right[j]);
        j += 1;
      }
    }
    return output.concat(left.slice(i), right.slice(j));
  }

  function bubbleSort(arr, key, descending = false) {
    const clone = [...arr];
    for (let i = 0; i < clone.length - 1; i++) {
      for (let j = 0; j < clone.length - i - 1; j++) {
        const left = getComparable(clone[j], key);
        const right = getComparable(clone[j + 1], key);
        const condition = descending ? left < right : left > right;
        if (condition) {
          const temp = clone[j];
          clone[j] = clone[j + 1];
          clone[j + 1] = temp;
        }
      }
    }
    return clone;
  }

  function selectionSort(arr, key) {
    const clone = [...arr];
    for (let i = 0; i < clone.length - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < clone.length; j++) {
        if (getComparable(clone[j], key) < getComparable(clone[minIdx], key)) {
          minIdx = j;
        }
      }
      if (minIdx !== i) {
        [clone[i], clone[minIdx]] = [clone[minIdx], clone[i]];
      }
    }
    return clone;
  }

  function insertionSort(arr, key) {
    const clone = [...arr];
    for (let i = 1; i < clone.length; i++) {
      const current = clone[i];
      let j = i - 1;
      while (j >= 0 && getComparable(clone[j], key) > getComparable(current, key)) {
        clone[j + 1] = clone[j];
        j -= 1;
      }
      clone[j + 1] = current;
    }
    return clone;
  }

  function quickSort(arr, key) {
    const clone = [...arr];

    function sort(low, high) {
      if (low >= high) return;
      const pivotIdx = partition(low, high);
      sort(low, pivotIdx - 1);
      sort(pivotIdx + 1, high);
    }

    function partition(low, high) {
      const pivot = getComparable(clone[high], key);
      let i = low - 1;

      for (let j = low; j < high; j++) {
        if (getComparable(clone[j], key) <= pivot) {
          i += 1;
          [clone[i], clone[j]] = [clone[j], clone[i]];
        }
      }

      [clone[i + 1], clone[high]] = [clone[high], clone[i + 1]];
      return i + 1;
    }

    sort(0, clone.length - 1);
    return clone;
  }

  function linearSearch(arr, target, key) {
    for (let i = 0; i < arr.length; i++) {
      if (getComparable(arr[i], key) === target) return i;
    }
    return -1;
  }

  function binarySearch(sortedArr, target, key) {
    let left = 0;
    let right = sortedArr.length - 1;
    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      const midVal = getComparable(sortedArr[mid], key);
      if (midVal === target) return mid;
      if (midVal < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
    return -1;
  }

  window.DivyaDSA = {
    Queue,
    Stack,
    Deque,
    PriorityQueue,
    HashTable,
    LinkedList,
    mergeSort,
    bubbleSort,
    selectionSort,
    insertionSort,
    quickSort,
    linearSearch,
    binarySearch
  };
})();
