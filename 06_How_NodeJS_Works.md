# How Node.js Works

> A deep yet approachable look at what happens under the hood when you run a Node.js program — the engine, the event loop, the thread pool, and how they work together to make Node fast at I/O despite being single-threaded.

---

## Table of Contents

1. [What Is Node.js](#1-what-is-nodejs)
2. [The Big Picture (Architecture)](#2-the-big-picture-architecture)
3. [Core Components](#3-core-components)
4. [The V8 Engine](#4-the-v8-engine)
5. [libuv](#5-libuv)
6. [The Single-Threaded Model](#6-the-single-threaded-model)
7. [The Call Stack](#7-the-call-stack)
8. [Non-Blocking I/O and the Thread Pool](#8-non-blocking-io-and-the-thread-pool)
9. [The Event Loop](#9-the-event-loop)
10. [Event Loop Phases](#10-event-loop-phases)
11. [Microtasks vs Macrotasks](#11-microtasks-vs-macrotasks)
12. [Full Lifecycle of a Program](#12-full-lifecycle-of-a-program)
13. [How a Server Handles Requests](#13-how-a-server-handles-requests)
14. [CPU-Bound vs I/O-Bound Work](#14-cpu-bound-vs-io-bound-work)
15. [Key Takeaways](#15-key-takeaways)
16. [Quick Reference](#16-quick-reference)

---

## 1. What Is Node.js

Node.js is **not** a programming language and **not** a framework. It is a **runtime environment** that lets you run JavaScript outside the browser — on a server, your laptop, anywhere.

| Misconception | Reality |
| :--- | :--- |
| "Node.js is a language" | No — the language is JavaScript. Node is the environment that runs it. |
| "Node.js is a framework" | No — Express is a framework. Node is the runtime underneath it. |
| "Node.js is multi-threaded" | The JavaScript you write runs on a single thread; heavy I/O is offloaded behind the scenes. |

Before Node, JavaScript could only run inside a browser. Node took Google's **V8 engine** (the same one in Chrome), wrapped it with extra capabilities (file access, networking, etc.), and made server-side JavaScript possible.

> **In one line:** Node.js = V8 engine + libuv + a set of built-in C++ APIs, bundled so JavaScript can run on a server.

---

## 2. The Big Picture (Architecture)

When you run `node app.js`, here is what your code is actually sitting on top of:

```
              Your JavaScript Code
                       |
                       v
   +---------------------------------------+
   |               NODE.JS                  |
   |                                        |
   |   +--------------------------------+   |
   |   |   V8 Engine                    |   |   runs your JavaScript
   |   |   (compiles JS -> machine code)|   |
   |   +--------------------------------+   |
   |                                        |
   |   +--------------------------------+   |
   |   |   Node.js Bindings (C++)       |   |   bridge between JS and C++
   |   +--------------------------------+   |
   |                                        |
   |   +--------------------------------+   |
   |   |   libuv (C library)            |   |
   |   |   - Event Loop                 |   |   handles async operations
   |   |   - Thread Pool                |   |   handles heavy I/O
   |   +--------------------------------+   |
   |                                        |
   +---------------------------------------+
                       |
                       v
              Operating System
        (files, network, timers, etc.)
```

The two pieces that matter most are **V8** (runs your code) and **libuv** (handles everything asynchronous). The rest of these notes zoom into how they cooperate.

---

## 3. Core Components

| Component | Written in | Job |
| :--- | :--- | :--- |
| **V8 Engine** | C++ | Compiles and executes your JavaScript |
| **libuv** | C | Provides the event loop and thread pool for async I/O |
| **Node Bindings** | C++ | Connect JavaScript calls to underlying C++ / OS features |
| **Core Modules** | JS + C++ | Built-in modules like `fs`, `http`, `path`, `events` |

---

## 4. The V8 Engine

V8 is Google's open-source JavaScript engine. It is what actually **runs** your code.

- It takes your human-readable JavaScript and compiles it directly into **machine code** (not interpreted line by line, which makes it fast).
- It manages **memory** — allocating space for your variables and objects, and running **garbage collection** to free memory you no longer use.
- It provides the **call stack** and the **heap**:

| V8 Memory Area | Stores |
| :--- | :--- |
| **Call Stack** | Function calls currently executing (tracks "where are we now") |
| **Heap** | Objects, variables, and data your program creates |

> V8 only understands JavaScript. It has no idea how to read a file or open a network socket — those abilities come from Node wrapping it with libuv and C++ bindings.

---

## 5. libuv

libuv is a C library that gives Node its superpower: **asynchronous, non-blocking I/O**. It provides two critical things:

1. **The Event Loop** — the mechanism that lets a single thread juggle many operations.
2. **The Thread Pool** — a small set of background threads for operations that cannot be done asynchronously by the OS.

Whenever your JavaScript asks to read a file, query a database, or make a network request, that work is handed to libuv, which deals with it in the background and notifies your code when it is done.

---

## 6. The Single-Threaded Model

The JavaScript you write runs on **one single thread** — called the **main thread**. This means only one line of your code executes at any given moment.

This sounds like a limitation, but it is paired with the event loop and thread pool to stay efficient:

```
Other languages (e.g. traditional Java/PHP):
   New request -> spawn a NEW THREAD for each one
   1000 requests -> 1000 threads -> heavy memory use

Node.js:
   All requests -> ONE main thread + event loop
   Slow work offloaded to libuv -> thread stays free
   1000 requests -> handled efficiently on one thread
```

| | Multi-threaded (per request) | Node.js (single thread + loop) |
| :--- | :--- | :--- |
| Threads created | One per request | One main thread total |
| Memory cost | High | Low |
| Complexity | Locks, race conditions | Simpler model |
| Strength | CPU-heavy parallel work | Many simultaneous I/O operations |

> The golden rule that follows from this: **never block the single thread.** If you run slow synchronous code, every other user waits.

---

## 7. The Call Stack

The call stack is V8's way of tracking which function is running. It works **Last In, First Out (LIFO)** — the most recently called function finishes first.

```js
function first() {
  second();
  console.log("first done");
}

function second() {
  console.log("second running");
}

first();
```

How the stack fills and empties:

```
Step 1: call first()        Step 2: first calls second()    Step 3: second finishes
  +-----------+               +-----------+                    +-----------+
  |  first()  |               |  second() |                    |  first()  |
  +-----------+               |  first()  |                    +-----------+
                              +-----------+
```

> Because there is only one call stack, only one thing runs at a time. If a function takes a long time, the stack is **blocked** and nothing else can run — this is exactly why blocking code freezes a Node app.

---

## 8. Non-Blocking I/O and the Thread Pool

Here is the clever part. When your code hits a slow operation (file read, network call), Node does **not** wait on the main thread. Instead:

1. The operation is handed off to **libuv**.
2. libuv either uses the **operating system's** async abilities (for network I/O) or its own **thread pool** (for file system, DNS, crypto, compression).
3. The main thread is immediately **free** to run other code.
4. When the operation completes, its callback is queued to run later.

```
   Main Thread                    libuv
   -----------                    -----
   fs.readFile(...)  ----hand off---->  Thread Pool reads file
   continue running                     (in the background)
   other code...                              |
        ...                                   | (file ready)
   run the callback  <----notify-------  push callback to queue
```

### The Thread Pool

libuv keeps a small pool of background threads (default **4**) for tasks the OS cannot do asynchronously on its own.

| Uses the thread pool | Uses the OS directly (no thread pool) |
| :--- | :--- |
| File system operations (`fs`) | TCP / UDP networking |
| DNS lookups (`dns.lookup`) | HTTP requests |
| Crypto (`crypto.pbkdf2`, etc.) | Most socket operations |
| Compression (`zlib`) | |

You can change the pool size with the environment variable:

```bash
UV_THREADPOOL_SIZE=8 node app.js
```

> This is the resolution of the apparent contradiction: your JavaScript is single-threaded, but Node itself uses multiple threads behind the scenes to handle heavy I/O without blocking you.

---

## 9. The Event Loop

The event loop is the **heart of Node.js**. It is an endless loop, running on the main thread, whose job is to:

> Continuously check: "Is the call stack empty? If so, is there any finished async work waiting? If yes, run its callback."

```
   +-----------------------------------------------+
   |                                               |
   |   Is the call stack empty?                    |
   |          |                                    |
   |          v                                    |
   |   Are there callbacks waiting in the queue?   |
   |          |                                    |
   |          v                                    |
   |   Take the next callback and run it           |
   |          |                                    |
   |          +-------> (loop back to the top) ----+
   |                                               |
   +-----------------------------------------------+
```

The event loop is what makes asynchronous callbacks run **after** your synchronous code. It cannot run a queued callback until the call stack is completely empty (i.e. your main script has finished its synchronous work).

This is why this classic example prints in this order:

```js
console.log("A");           // synchronous

setTimeout(() => {
  console.log("B");         // queued, runs later
}, 0);

console.log("C");           // synchronous
```

```
Output:
A
C
B    <- the event loop runs this only after sync code (A, C) is done
```

---

## 10. Event Loop Phases

The event loop is not one single queue — libuv runs through several **phases** in a fixed order, each handling a specific type of callback. Every full pass through these phases is called a **tick**.

```
   ┌───────────────────────────┐
   │         timers            │   setTimeout / setInterval callbacks
   └─────────────┬─────────────┘
   ┌─────────────▼─────────────┐
   │     pending callbacks     │   certain deferred I/O callbacks
   └─────────────┬─────────────┘
   ┌─────────────▼─────────────┐
   │       idle, prepare       │   internal use only
   └─────────────┬─────────────┘
   ┌─────────────▼─────────────┐
   │           poll            │   retrieve new I/O; run I/O callbacks
   └─────────────┬─────────────┘
   ┌─────────────▼─────────────┐
   │           check           │   setImmediate callbacks
   └─────────────┬─────────────┘
   ┌─────────────▼─────────────┐
   │      close callbacks      │   e.g. socket 'close' events
   └───────────────────────────┘
        (then loop again)
```

| Phase | Handles |
| :--- | :--- |
| **timers** | Callbacks from `setTimeout()` and `setInterval()` whose time has elapsed |
| **pending callbacks** | Some system-level I/O callbacks deferred from a previous tick |
| **idle, prepare** | Internal only — not for your code |
| **poll** | The main phase: retrieves new I/O events and runs their callbacks (file reads, incoming connections) |
| **check** | Callbacks scheduled with `setImmediate()` |
| **close callbacks** | Cleanup callbacks like `socket.on("close", ...)` |

> The **poll** phase is where Node spends most of its time waiting for and processing I/O. Understanding that timers run in one phase and `setImmediate` in another explains many ordering surprises.

---

## 11. Microtasks vs Macrotasks

Not all callbacks are equal. Node keeps **two special high-priority queues** that are drained **between** every event loop phase and after each callback — before moving on.

| Queue | Contains | Priority |
| :--- | :--- | :--- |
| **`process.nextTick` queue** | Callbacks from `process.nextTick()` | Highest — drained first |
| **Microtask queue** | Resolved Promise callbacks (`.then`, `await`) | High — drained next |
| **Macrotask queues** | `setTimeout`, `setImmediate`, I/O callbacks | Normal — the event loop phases above |

The order of priority on each pass:

```
1. Run current operation
2. Drain ALL process.nextTick callbacks
3. Drain ALL promise microtasks
4. Move to the next event loop phase (macrotask)
5. Repeat
```

Example showing the priority:

```js
console.log("1: sync start");

setTimeout(() => console.log("2: setTimeout"), 0);   // macrotask

Promise.resolve().then(() => console.log("3: promise")); // microtask

process.nextTick(() => console.log("4: nextTick"));   // highest priority

console.log("5: sync end");
```

```
Output:
1: sync start
5: sync end
4: nextTick      <- highest priority, before promises
3: promise       <- microtask, before timers
2: setTimeout    <- macrotask, runs last
```

> Takeaway: synchronous code first, then `process.nextTick`, then promises, then timers/I/O. Microtasks always jump ahead of the next phase.

---

## 12. Full Lifecycle of a Program

Putting it all together — what happens, start to finish, when you run a Node script:

```
   1. Node starts, initializes V8 and libuv
                |
                v
   2. Your script is read and synchronous code runs top to bottom
      (each call goes on the call stack)
                |
                v
   3. Async operations (fs, timers, network) are handed to libuv
      -> thread pool or OS handles them in the background
                |
                v
   4. Synchronous code finishes -> call stack is now empty
                |
                v
   5. Event loop begins:
        - drain nextTick + promise microtasks
        - run timer callbacks (timers phase)
        - run I/O callbacks (poll phase)
        - run setImmediate callbacks (check phase)
        - (microtasks drained between each)
                |
                v
   6. Loop repeats as long as there is pending work
                |
                v
   7. No callbacks left, no pending operations -> Node exits
```

| Stage | What runs |
| :--- | :--- |
| Startup | V8 + libuv initialize |
| Main module | All top-level synchronous code |
| Offload | Async tasks go to libuv (background) |
| Event loop | Queued callbacks run, phase by phase |
| Exit | Loop empties, process ends |

---

## 13. How a Server Handles Requests

This is where Node's design pays off. A single thread can serve thousands of users at once:

```
   Request A arrives ──► main thread receives it
                         starts a DB query (handed to libuv)
                         main thread is FREE again
                                  │
   Request B arrives ──► handled immediately (thread was free)
                         starts a file read (handed to libuv)
                         main thread is FREE again
                                  │
   (A's DB query finishes) ──► callback queued ──► event loop runs it ──► respond to A
   (B's file read finishes) ─► callback queued ──► event loop runs it ──► respond to B
```

Because the slow parts (the database query, the file read) happen in the background via libuv, the single main thread is almost never stuck waiting. It spends its time **starting** work and **running callbacks**, not waiting on I/O.

> This is why Node excels at applications with lots of concurrent connections doing I/O — chat apps, APIs, streaming, real-time dashboards.

---

## 14. CPU-Bound vs I/O-Bound Work

Node's architecture makes it excellent for some workloads and poor for others. Knowing the difference tells you when to use Node.

| | I/O-Bound (Node excels) | CPU-Bound (Node struggles) |
| :--- | :--- | :--- |
| **Nature** | Waiting on external resources | Heavy computation on the CPU |
| **Examples** | Reading files, DB queries, API calls, streaming | Video encoding, image processing, complex math, large loops |
| **Why** | Offloaded to libuv; main thread stays free | Runs on the single main thread and **blocks** it |
| **Result** | Handles thousands at once | One heavy task freezes everything |

```js
// CPU-bound code BLOCKS the single thread - avoid in a server
function blockEverything() {
  let total = 0;
  for (let i = 0; i < 10_000_000_000; i++) {
    total += i;          // ties up the main thread; no other request can run
  }
  return total;
}
```

> For unavoidable CPU-heavy work, Node offers **Worker Threads** and the **cluster** module to run computation off the main thread — an advanced topic worth exploring once the basics are solid.

---

## 15. Key Takeaways

- **Node.js is a runtime**, not a language or framework — it runs JavaScript outside the browser.
- It is built on **V8** (runs your JS, compiles to machine code) and **libuv** (provides async I/O).
- Your JavaScript runs on a **single main thread** — one line at a time.
- The **event loop** lets that single thread handle many operations by running callbacks only when the call stack is empty.
- Slow I/O is **offloaded to libuv** — to the OS for networking, or to the **thread pool** (default 4) for files, DNS, crypto, and compression.
- The event loop runs in **phases** (timers → poll → check → close), with **microtasks** (`process.nextTick`, promises) drained in between at higher priority.
- Node is ideal for **I/O-bound** work and poor for **CPU-bound** work — never block the single thread.

---

## 16. Quick Reference

```
ARCHITECTURE
  Your JS  ->  V8 (executes)  +  libuv (async I/O)  ->  Operating System

THREADING
  JavaScript        = single main thread (one line at a time)
  Heavy I/O         = offloaded to libuv (OS or thread pool of 4)

EXECUTION ORDER (per pass)
  1. Synchronous code (call stack)
  2. process.nextTick queue       (highest priority)
  3. Promise microtask queue
  4. Event loop phase callbacks:
       timers -> poll -> check -> close

EVENT LOOP PHASES
  timers            -> setTimeout, setInterval
  pending callbacks -> deferred system I/O
  poll              -> retrieve & run I/O callbacks (main waiting spot)
  check             -> setImmediate
  close callbacks   -> 'close' events

WORKLOAD FIT
  I/O-bound  -> Node is excellent  (files, DB, APIs, streaming)
  CPU-bound  -> Node struggles     (use Worker Threads / cluster)
```

| Concept | One-line summary |
| :--- | :--- |
| **V8** | Runs your JavaScript |
| **libuv** | Handles asynchronous I/O |
| **Single thread** | Your code runs one line at a time |
| **Event loop** | Runs callbacks when the stack is empty |
| **Thread pool** | Background threads (4) for heavy I/O |
| **Microtasks** | Promises + `nextTick`, run before the next phase |
| **Never block** | Slow synchronous code freezes everything |
