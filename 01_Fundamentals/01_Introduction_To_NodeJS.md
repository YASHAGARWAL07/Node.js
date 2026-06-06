# Introduction to Node.js

## What is Node.js?

Node.js is an open-source, cross-platform JavaScript runtime environment that allows JavaScript code to run outside a web browser.

Traditionally, JavaScript was primarily used for client-side development, where code executes inside a browser. Node.js extends JavaScript to the server side, enabling developers to build backend applications, APIs, command-line tools, real-time applications, and microservices using JavaScript.

Node.js enables full-stack development by allowing the same programming language to be used for both frontend and backend development.

---

## Why Was Node.js Created?

Before Node.js, developers typically used different technologies for frontend and backend development.

| Layer | Technology |
|---------|-------------|
| Frontend | JavaScript |
| Backend | Java, PHP, Python, Ruby, .NET |

This required learning and maintaining multiple programming languages.

Node.js solved this problem by allowing JavaScript to run on servers, making it possible to use a single language throughout the application stack.

---

## History of Node.js

- Created by Ryan Dahl
- Released in 2009
- Built on Google's V8 JavaScript Engine
- Designed to handle large numbers of concurrent network connections efficiently

The main objective behind Node.js was to create a scalable and efficient platform for modern web applications.

---

## What is a Runtime Environment?

A Runtime Environment is software that provides the necessary infrastructure for executing programs.

Examples:

| Language | Runtime Environment |
|-----------|--------------------|
| Java | JRE |
| Python | Python Interpreter |
| JavaScript (Browser) | Browser Runtime |
| JavaScript (Server) | Node.js |

Node.js provides:

- File System Access
- Network Access
- Process Management
- Operating System Interaction
- Memory Management

These capabilities are not available in standard browser JavaScript.

---

## V8 JavaScript Engine

Node.js is built on Google's V8 JavaScript Engine.

The V8 engine is responsible for executing JavaScript code efficiently.

### Working of V8 Engine

```text
JavaScript Code
        │
        ▼
   V8 Engine
        │
        ▼
 Machine Code
        │
        ▼
      CPU
```

Instead of interpreting JavaScript line by line, V8 compiles JavaScript into machine code, which significantly improves execution speed.

### Advantages of V8

- High Performance
- Fast Execution
- Efficient Memory Management
- Just-In-Time (JIT) Compilation

---

# Process and Thread

Before understanding Node.js architecture, it is important to understand processes and threads.

---

## What is a Process?

A process is an instance of a program in execution.

Examples:

- Chrome Browser
- VS Code
- Spotify
- Terminal

Each running application is a separate process.

### Characteristics

- Has its own memory space
- Runs independently
- Can contain multiple threads

---

## What is a Thread?

A thread is the smallest unit of execution within a process.

A process may contain one or more threads.

Example:

```text
Chrome Process
│
├── Rendering Thread
├── Network Thread
├── JavaScript Thread
└── GPU Thread
```

Threads share the memory allocated to their parent process.

---

## Difference Between Process and Thread

| Process | Thread |
|----------|---------|
| Independent execution unit | Part of a process |
| Own memory space | Shares memory |
| Heavyweight | Lightweight |
| Slower creation | Faster creation |
| Communication is expensive | Communication is faster |

---

# Is Node.js Single Threaded?

One of the most commonly asked interview questions.

### Answer

Node.js executes JavaScript code on a single main thread.

```text
Main Thread
      │
      ▼
 Executes JavaScript
```

Only one JavaScript statement executes at a time.

However, Node.js is not limited to a single thread internally.

It uses:

- Event Loop
- Thread Pool
- Worker Threads

to achieve high performance and concurrency.

Therefore:

> Node.js is single-threaded for JavaScript execution but uses multiple threads internally for handling background operations.

---

# Synchronous Operations

Synchronous execution means tasks are performed one after another.

The next task starts only after the current task finishes.

### Example

```javascript
console.log("A");
console.log("B");
console.log("C");
```

### Output

```text
A
B
C
```

### Execution Flow

```text
A
↓
B
↓
C
```

---

## Synchronous File Reading

```javascript
const fs = require('fs');

const data = fs.readFileSync('demo.txt', 'utf8');

console.log(data);
console.log("Completed");
```

### Execution

```text
Read File
    ↓
Wait
    ↓
File Read Complete
    ↓
Continue Execution
```

The program waits until the file is completely read.

This is called a Blocking Operation.

---

# Asynchronous Operations

Asynchronous execution allows Node.js to start a task and continue executing other code without waiting for the task to complete.

### Example

```javascript
console.log("Start");

setTimeout(() => {
    console.log("Timer Completed");
}, 3000);

console.log("End");
```

### Output

```text
Start
End
Timer Completed
```

### Execution Flow

```text
Start
   ↓
Timer Started
   ↓
End
   ↓
Timer Callback Executes
```

---

## Asynchronous File Reading

```javascript
const fs = require('fs');

fs.readFile('demo.txt', 'utf8', (err, data) => {
    console.log(data);
});

console.log("Completed");
```

### Output

```text
Completed
File Content
```

The application continues executing while the file is being read in the background.

---

# Blocking vs Non-Blocking I/O

## Blocking I/O

The program waits until the operation finishes.

Example:

```javascript
fs.readFileSync()
```

### Flow

```text
Request
   ↓
Wait
   ↓
Response
   ↓
Continue
```

---

## Non-Blocking I/O

The operation executes in the background.

Example:

```javascript
fs.readFile()
```

### Flow

```text
Request
   ↓
Continue Execution
   ↓
Operation Completes
   ↓
Callback Executes
```

---

## Comparison

| Blocking | Non-Blocking |
|-----------|-------------|
| Waits for completion | Doesn't wait |
| Lower scalability | Higher scalability |
| Synchronous APIs | Asynchronous APIs |
| Simpler execution flow | Better performance |

---

# Event Loop

The Event Loop is the core mechanism that enables Node.js to perform asynchronous operations efficiently.

It continuously monitors:

- Call Stack
- Callback Queue
- Microtask Queue

and determines when callbacks should be executed.

---

## Event Loop Architecture

```text
          ┌─────────────┐
          │ Call Stack  │
          └──────┬──────┘
                 │
                 ▼
           Event Loop
                 │
                 ▼
        Callback Queue
```

---

## Example

```javascript
console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

console.log("C");
```

### Output

```text
A
C
B
```

### Reason

```text
A executes immediately
C executes immediately
B enters Callback Queue
Event Loop moves B later
```

---

# Thread Pool (libuv)

Node.js internally uses a library called libuv.

libuv provides:

- Event Loop
- Thread Pool
- Asynchronous I/O Operations

---

## Default Thread Pool Size

```text
4 Threads
```

Can be increased if required.

---

## Operations Handled by Thread Pool

- File System Operations
- DNS Lookups
- Cryptographic Operations
- Data Compression

---

## Architecture

```text
Main Thread
      │
      ▼
 Event Loop
      │
      ▼
 Thread Pool
 ┌────┼────┬────┐
 ▼    ▼    ▼    ▼
T1   T2   T3   T4
```

---

## File Read Operation Flow

```text
1. Main Thread receives request.
2. Request sent to Thread Pool.
3. Thread performs file reading.
4. Result returned.
5. Callback added to Queue.
6. Event Loop executes callback.
```

---

# Worker Threads

The Thread Pool is primarily designed for I/O operations.

For CPU-intensive computations, Node.js provides Worker Threads.

Examples:

- Image Processing
- Video Encoding
- Machine Learning
- Large Calculations
- Data Analysis

---

## Worker Thread Architecture

```text
Main Thread
│
├── Worker Thread 1
├── Worker Thread 2
├── Worker Thread 3
└── Worker Thread 4
```

Each worker executes JavaScript independently.

---

# High-Level Node.js Architecture

```text
                Client
                  │
                  ▼
            Node.js Server
                  │
                  ▼
              Event Loop
                  │
      ┌───────────┼───────────┐
      ▼           ▼           ▼
 File System     DNS      Crypto
      ▼           ▼           ▼
        libuv Thread Pool
                  │
                  ▼
           Callback Queue
                  │
                  ▼
              Event Loop
                  │
                  ▼
               Response
```

---

# Browser JavaScript vs Node.js

| Feature | Browser JavaScript | Node.js |
|----------|-------------------|----------|
| Runs In | Browser | Server |
| DOM Access | Yes | No |
| File System Access | No | Yes |
| Network Operations | Limited | Extensive |
| Backend Development | No | Yes |

---

# Common Use Cases

## REST APIs

Backend services for web and mobile applications.

## Real-Time Applications

Examples:

- Chat Applications
- Live Notifications
- Multiplayer Games

## Streaming Applications

Examples:

- Video Streaming
- Audio Streaming

## Microservices

Lightweight and scalable services.

## Command-Line Tools

Examples:

- npm
- Vite
- ESLint
- Webpack

---

# Advantages of Node.js

1. Uses JavaScript everywhere.
2. High performance due to V8.
3. Non-blocking architecture.
4. Excellent scalability.
5. Large npm ecosystem.
6. Strong community support.

---

# Limitations of Node.js

1. Not ideal for CPU-intensive tasks.
2. Single main thread can become blocked.
3. Requires understanding of asynchronous programming.

---

# Interview Questions

### What is Node.js?

Node.js is an open-source JavaScript runtime environment that allows JavaScript execution outside a browser.

### Is Node.js a programming language?

No. It is a runtime environment.

### What engine does Node.js use?

Google's V8 JavaScript Engine.

### What is the Event Loop?

A mechanism responsible for managing asynchronous operations.

### What is libuv?

A library that provides asynchronous I/O, Event Loop, and Thread Pool functionality.

### Is Node.js single-threaded?

JavaScript execution is single-threaded, but Node.js uses multiple threads internally.

### Difference between synchronous and asynchronous operations?

Synchronous operations block execution until completion, while asynchronous operations allow execution to continue without waiting.

### What is a Thread Pool?

A collection of worker threads used to perform expensive background operations.

### What are Worker Threads?

Threads used to execute CPU-intensive JavaScript code separately from the main thread.

---

# Summary

- Node.js is a JavaScript Runtime Environment.
- Built on Google's V8 Engine.
- Uses Event Loop and Non-Blocking I/O.
- Executes JavaScript on a single main thread.
- Uses libuv Thread Pool for background tasks.
- Supports Worker Threads for CPU-intensive workloads.
- Widely used for APIs, real-time systems, streaming services, and scalable backend applications.