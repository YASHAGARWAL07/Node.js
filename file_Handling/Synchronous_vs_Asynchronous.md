# Synchronous vs Asynchronous in Node.js

Notes on blocking and non-blocking execution — one of the most important concepts in Node.js.

---

## 1. The Core Idea

Node.js runs JavaScript on a **single thread**. This means it can only do one thing at a time in your code. How that single thread handles slow operations (file reads, network calls, database queries) is what separates synchronous from asynchronous code.

| | Synchronous | Asynchronous |
|---|-------------|--------------|
| **Execution** | One task at a time, in order | Starts a task, moves on, handles the result later |
| **Behavior** | Blocking | Non-blocking |
| **Waits for result?** | Yes, before moving on | No, continues immediately |
| **Best for** | Quick, simple operations | I/O: files, network, databases |

---

## 2. Synchronous (Blocking)

Each line waits for the previous one to finish. If a line takes time, everything after it is **blocked** until it completes.

```js
console.log("First");
console.log("Second");
console.log("Third");

// Output:
// First
// Second
// Third
```

### Synchronous file read

```js
const fs = require("fs");

console.log("Start");

const data = fs.readFileSync("file.txt", "utf-8"); // blocks here until done
console.log(data);

console.log("End");

// Output:
// Start
// (file contents)
// End
```

The program **stops and waits** at `readFileSync`. Nothing else can run during the read. With a large file or a slow disk, the entire application freezes.

---

## 3. Asynchronous (Non-Blocking)

The operation is started, and the program continues without waiting. When the operation finishes, a callback (or promise) handles the result.

### Asynchronous file read

```js
const fs = require("fs");

console.log("Start");

fs.readFile("file.txt", "utf-8", (err, data) => {
  if (err) throw err;
  console.log(data); // runs later, when the read finishes
});

console.log("End");

// Output:
// Start
// End
// (file contents)
```

Notice the order: `End` prints **before** the file contents. Node did not wait — it kicked off the read, moved on to `End`, and ran the callback only once the file was ready.

---

## 4. Why Node.js Prefers Asynchronous

Because Node runs on a single thread, blocking that thread blocks the **entire application** — including every other user's request on a server.

```
Synchronous server:
Request A arrives -> reads a large file (blocks) -> Request B waits... and waits...

Asynchronous server:
Request A arrives -> starts file read -> Request B handled immediately
                  -> A's callback runs when its file is ready
```

This non-blocking model is what makes Node efficient at handling many simultaneous connections.

---

## 5. The Event Loop (Brief Mental Model)

1. Synchronous code runs first, top to bottom.
2. Asynchronous operations (file reads, timers, network) are handed off and run in the background.
3. When they finish, their callbacks are placed in a queue.
4. The event loop picks up queued callbacks and runs them once the main code is done.

This is why asynchronous callbacks always run **after** the synchronous code, even with a `0ms` delay:

```js
console.log("A");

setTimeout(() => console.log("B"), 0);

console.log("C");

// Output:
// A
// C
// B   <- runs after sync code, even with 0ms
```

---

## 6. Ways to Handle Asynchronous Code

### a) Callbacks

A function passed in to run when the operation completes.

```js
fs.readFile("file.txt", "utf-8", (err, data) => {
  if (err) return console.error(err);
  console.log(data);
});
```

Drawback: nesting many callbacks leads to **callback hell** — hard to read and maintain.

```js
// Callback hell example
readFile("a.txt", (err, a) => {
  readFile("b.txt", (err, b) => {
    readFile("c.txt", (err, c) => {
      // deeply nested and hard to follow
    });
  });
});
```

### b) Promises

A cleaner way to represent a future value. Has three states: pending, fulfilled, rejected.

```js
const fs = require("fs").promises;

fs.readFile("file.txt", "utf-8")
  .then((data) => console.log(data))
  .catch((err) => console.error(err));
```

### c) Async / Await

Syntactic sugar over promises. Lets asynchronous code read like synchronous code, while staying non-blocking.

```js
const fs = require("fs").promises;

async function readData() {
  try {
    const data = await fs.readFile("file.txt", "utf-8");
    console.log(data);
  } catch (err) {
    console.error(err);
  }
}

readData();
```

This is the modern, preferred approach for readability.

---

## 7. When to Use Which

| Use Synchronous | Use Asynchronous |
|-----------------|------------------|
| Startup configuration (e.g. reading a config file once before the server starts) | Handling requests in a running server |
| Simple scripts and CLI tools where blocking is acceptable | Any file, network, or database I/O |
| One-off operations where order matters and the cost is tiny | High-concurrency applications |

**Rule of thumb:** Default to asynchronous for any I/O. Reach for synchronous only for quick, one-time setup tasks.

---

## 8. Key Takeaways

- Node.js is single-threaded; blocking the thread blocks everything.
- Synchronous code waits (blocks); asynchronous code does not (non-blocking).
- Async file methods (`fs.readFile`) take a callback; sync versions (`fs.readFileSync`) return directly and block.
- Asynchronous callbacks always run after synchronous code, governed by the event loop.
- Prefer `async/await` for clean, readable asynchronous code.

---

## Quick Reference

```js
// Synchronous — blocks
const data = fs.readFileSync("file.txt", "utf-8");

// Asynchronous — callback
fs.readFile("file.txt", "utf-8", (err, data) => { /* ... */ });

// Asynchronous — promise
fs.promises.readFile("file.txt", "utf-8").then(data => { /* ... */ });

// Asynchronous — async/await
const data = await fs.promises.readFile("file.txt", "utf-8");
```
