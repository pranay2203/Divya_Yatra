(function () {
  const {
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
  } = window.DivyaDSA;

  const buttons = document.querySelectorAll("button[data-viz]");
  const runFullDemoBtn = document.getElementById("runFullDemo");
  const demoStatus = document.getElementById("demoStatus");
  const complexityTitle = document.getElementById("complexityTitle");
  const complexityGrid = document.getElementById("complexityGrid");
  let isRunning = false;

  const complexityMap = {
    queue: { label: "Queue", best: "O(1)", avg: "O(1)", worst: "O(1)", space: "O(n)" },
    hash: { label: "Hash Table (Chaining)", best: "O(1)", avg: "O(1)", worst: "O(n)", space: "O(n)" },
    stack: { label: "Stack", best: "O(1)", avg: "O(1)", worst: "O(1)", space: "O(n)" },
    deque: { label: "Deque", best: "O(1)", avg: "O(1)", worst: "O(1)", space: "O(n)" },
    priority: { label: "Priority Queue (Heap)", best: "O(1)", avg: "O(log n)", worst: "O(log n)", space: "O(n)" },
    linked: { label: "Linked List", best: "O(1)", avg: "O(n)", worst: "O(n)", space: "O(n)" },
    sort: { label: "Sorting (Bubble, Selection, Insertion, Merge, Quick)", best: "O(n log n)", avg: "O(n log n)", worst: "O(n^2)", space: "O(n)" },
    linear: { label: "Linear Search", best: "O(1)", avg: "O(n)", worst: "O(n)", space: "O(1)" },
    binary: { label: "Binary Search", best: "O(1)", avg: "O(log n)", worst: "O(log n)", space: "O(1)" }
  };

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function paint(container, values, activeIndex = -1) {
    container.innerHTML = values
      .map((v, i) => `<div class="viz-item ${i === activeIndex ? "active" : ""}">${v}</div>`)
      .join("");
  }

  function renderComplexity(activeKind = "") {
    const entries = Object.entries(complexityMap);
    complexityGrid.innerHTML = entries
      .map(([kind, c]) => {
        const activeClass = activeKind === kind ? "complexity-card active" : "complexity-card";
        return `<article class="${activeClass}">
          <h4>${c.label}</h4>
          <p>Best: ${c.best}</p>
          <p>Average: ${c.avg}</p>
          <p>Worst: ${c.worst}</p>
          <p>Space: ${c.space}</p>
        </article>`;
      })
      .join("");
  }

  function setComplexity(kind) {
    const data = complexityMap[kind];
    if (!data) return;
    complexityTitle.textContent = `Active: ${data.label} | Best ${data.best}, Avg ${data.avg}, Worst ${data.worst}, Space ${data.space}`;
    renderComplexity(kind);
  }

  async function runQueue() {
    const el = document.getElementById("vizQueue");
    const queue = new Queue();
    const items = ["BK1", "BK2", "BK3", "BK4"];
    for (const item of items) {
      queue.enqueue(item);
      paint(el, queue.toArray());
      await sleep(280);
    }
    queue.dequeue();
    paint(el, queue.toArray());
  }

  async function runHash() {
    const el = document.getElementById("vizHash");
    const table = new HashTable(7);
    const rows = ["DY-A12", "DY-B24", "DY-C36", "DY-D48", "DY-E50"];
    el.innerHTML = "";
    for (const id of rows) {
      table.set(id, { id });
      const arr = table.buckets.map((bucket, i) => `${i}: ${bucket.map((x) => x[0]).join(" -> ") || "-"}`);
      paint(el, arr);
      await sleep(320);
    }
  }

  async function runStack() {
    const el = document.getElementById("vizStack");
    const stack = new Stack();
    [10, 20, 30, 40].forEach((v) => {
      stack.push(v);
    });
    paint(el, stack.toArray().map((x) => `Push ${x}`));
    await sleep(500);
    stack.pop();
    paint(el, stack.toArray().map((x) => `Node ${x}`), stack.toArray().length - 1);
  }

  async function runDeque() {
    const el = document.getElementById("vizDeque");
    const deque = new Deque(["B"]);
    paint(el, deque.toArray());
    await sleep(250);
    deque.addFront("A");
    paint(el, deque.toArray());
    await sleep(250);
    deque.addRear("C");
    paint(el, deque.toArray());
    await sleep(250);
    deque.removeFront();
    paint(el, deque.toArray());
    await sleep(250);
    deque.removeRear();
    paint(el, deque.toArray());
  }

  async function runPriorityQueue() {
    const el = document.getElementById("vizPriority");
    const pq = new PriorityQueue();
    const tasks = [
      ["General", 4],
      ["Senior", 2],
      ["VIP", 1],
      ["Normal", 3]
    ];

    for (const task of tasks) {
      pq.enqueue(task[0], task[1]);
      paint(el, pq.toArray().map((x) => `${x.value}(p${x.priority})`));
      await sleep(320);
    }

    pq.dequeue();
    paint(el, pq.toArray().map((x) => `${x.value}(p${x.priority})`));
  }

  async function runLinkedList() {
    const el = document.getElementById("vizLinkedList");
    const list = new LinkedList();

    list.insertAtHead(30);
    list.insertAtHead(20);
    list.insertAtHead(10);
    paint(el, list.toArray().map((x) => `${x} ->`));
    await sleep(320);

    list.insertAtTail(40);
    paint(el, list.toArray().map((x) => `${x} ->`));
    await sleep(320);

    list.delete(20);
    paint(el, list.toArray().map((x) => `${x} ->`));
    await sleep(320);

    const found = list.search(30) ? "Found 30" : "Not Found";
    paint(el, [...list.toArray().map((x) => `${x} ->`), found]);
    await sleep(420);

    list.reverse();
    paint(el, list.toArray().map((x) => `${x} ->`));
    await sleep(320);

    list.createCycleForDemo();
    const hasCycle = list.hasCycle() ? "Cycle Detected" : "No Cycle";
    paint(el, [hasCycle]);
  }

  async function runSort() {
    const el = document.getElementById("vizSort");
    const nums = [34, 12, 56, 23, 9, 61];

    paint(el, nums);
    await sleep(350);

    const bubble = bubbleSort(nums);
    paint(el, bubble.map((x) => `B:${x}`));
    await sleep(350);

    const selection = selectionSort(nums);
    paint(el, selection.map((x) => `S:${x}`));
    await sleep(350);

    const insertion = insertionSort(nums);
    paint(el, insertion.map((x) => `I:${x}`));
    await sleep(350);

    const merged = mergeSort(nums);
    paint(el, merged.map((x) => `M:${x}`));
    await sleep(350);

    const quick = quickSort(nums);
    paint(el, quick.map((x) => `Q:${x}`));
  }

  async function runLinear() {
    const el = document.getElementById("vizLinear");
    const arr = [18, 7, 30, 42, 11, 25];
    const target = 11;

    for (let i = 0; i < arr.length; i++) {
      paint(el, arr, i);
      await sleep(220);
      if (arr[i] === target) break;
    }

    const idx = linearSearch(arr, target);
    paint(el, arr.map((x, i) => (i === idx ? `${x} ✓` : `${x}`)), idx);
  }

  async function runBinary() {
    const el = document.getElementById("vizBinary");
    const arr = [5, 10, 15, 20, 25, 30, 35, 40];
    const target = 25;
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      paint(el, arr, mid);
      await sleep(280);
      if (arr[mid] === target) break;
      if (arr[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }

    const idx = binarySearch(arr, target);
    paint(el, arr.map((x, i) => (i === idx ? `${x} ✓` : `${x}`)), idx);
  }

  async function run(kind) {
    if (isRunning) return;
    isRunning = true;
    if (demoStatus) demoStatus.textContent = `Running: ${complexityMap[kind].label}`;
    buttons.forEach((btn) => {
      btn.disabled = true;
    });
    if (runFullDemoBtn) runFullDemoBtn.disabled = true;

    setComplexity(kind);
    try {
      if (kind === "queue") await runQueue();
      if (kind === "hash") await runHash();
      if (kind === "stack") await runStack();
      if (kind === "deque") await runDeque();
      if (kind === "priority") await runPriorityQueue();
      if (kind === "linked") await runLinkedList();
      if (kind === "sort") await runSort();
      if (kind === "linear") await runLinear();
      if (kind === "binary") await runBinary();
    } finally {
      isRunning = false;
      buttons.forEach((btn) => {
        btn.disabled = false;
      });
      if (runFullDemoBtn) runFullDemoBtn.disabled = false;
      if (demoStatus) demoStatus.textContent = "Ready. You can run another demo or start full walkthrough.";
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      run(btn.dataset.viz);
    });
  });

  if (runFullDemoBtn) {
    runFullDemoBtn.addEventListener("click", async () => {
      if (isRunning) return;
      const sequence = ["queue", "hash", "stack", "deque", "priority", "linked", "sort", "linear", "binary"];
      if (demoStatus) demoStatus.textContent = "Full Demo started: sit back and watch the flow.";
      for (const kind of sequence) {
        await run(kind);
        await sleep(260);
      }
      if (demoStatus) demoStatus.textContent = "Full Demo completed. This flow covers the full syllabus mapping.";
    });
  }

  renderComplexity("");
})();
