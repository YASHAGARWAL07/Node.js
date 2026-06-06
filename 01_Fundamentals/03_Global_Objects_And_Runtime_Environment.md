# Global Objects and Runtime Environment in Node.js

## Introduction

When a Node.js application starts, it provides several built-in objects, functions, and variables that are available globally throughout the application.

Unlike normal modules that need to be imported using `require()` or `import`, these features are automatically available inside every Node.js file.

Understanding these runtime features is important because they are frequently used in real-world applications and commonly asked in interviews.

---

# What is the Node.js Runtime Environment?

A Runtime Environment is the software layer responsible for executing a program.

Node.js acts as a runtime environment for JavaScript outside the browser.

It provides:

- V8 JavaScript Engine
- Event Loop
- File System Access
- Networking APIs
- Process Management
- Global Objects
- Timers

Because of Node.js, JavaScript can interact with the operating system and perform backend operations.

---

# Global Objects

Global objects are available everywhere in a Node.js application without importing them.

Examples:

```javascript
console.log("Hello");
setTimeout(() => {}, 1000);
process.version;
```

Notice that no `require()` statement is used.

---

# The global Object

The `global` object is the top-level object in Node.js.

It is similar to the `window` object in browsers.

Browser:

```javascript
window.setTimeout(() => {
    console.log("Hello");
}, 1000);
```

Node.js:

```javascript
global.setTimeout(() => {
    console.log("Hello");
}, 1000);
```

In practice:

```javascript
setTimeout(() => {
    console.log("Hello");
}, 1000);
```

Node.js automatically makes global methods available.

---

## Common Global Functions

```javascript
setTimeout()
setInterval()
clearTimeout()
clearInterval()
setImmediate()
console.log()
```

All of these are accessible without imports.

---

# The console Object

The console object is used for displaying information.

---

## console.log()

Used for standard output.

```javascript
console.log("Hello Node.js");
```

Output:

```text
Hello Node.js
```

---

## console.error()

Used for displaying errors.

```javascript
console.error("Something went wrong");
```

---

## console.warn()

Used for warnings.

```javascript
console.warn("Warning");
```

---

## console.table()

Displays data in tabular form.

```javascript
console.table([
    {name: "Yash", age: 20},
    {name: "Rahul", age: 21}
]);
```

---

# __dirname

`__dirname` returns the absolute path of the current directory.

Example:

```javascript
console.log(__dirname);
```

Output:

```text
C:\Users\Yash\Node_JS\01_Fundamentals
```

---

## Use Cases

- Reading files
- Creating file paths
- Serving static files
- Working with Express

Example:

```javascript
const path = require("path");

const filePath = path.join(__dirname, "data.txt");

console.log(filePath);
```

---

# __filename

Returns the absolute path of the current file.

Example:

```javascript
console.log(__filename);
```

Output:

```text
C:\Users\Yash\Node_JS\01_Fundamentals\app.js
```

---

## Difference Between __dirname and __filename

| __dirname | __filename |
|------------|------------|
| Directory Path | Complete File Path |
| Returns Folder | Returns File |
| No Filename Included | Filename Included |

Example:

```text
__dirname
C:\Projects\NodeJS

__filename
C:\Projects\NodeJS\app.js
```

---

# The process Object

The process object contains information about the currently running Node.js process.

It allows interaction with the operating system and runtime environment.

Example:

```javascript
console.log(process);
```

---

# Useful process Properties

---

## process.version

Returns installed Node.js version.

```javascript
console.log(process.version);
```

Output:

```text
v22.16.0
```

---

## process.platform

Returns operating system.

```javascript
console.log(process.platform);
```

Possible Output:

```text
win32
linux
darwin
```

---

## process.cwd()

Returns current working directory.

```javascript
console.log(process.cwd());
```

---

## process.pid

Returns Process ID.

```javascript
console.log(process.pid);
```

Output:

```text
12345
```

---

# process.argv

Used to access command-line arguments.

---

## Example

File:

```javascript
console.log(process.argv);
```

Run:

```bash
node app.js hello world
```

Output:

```javascript
[
  '/usr/local/bin/node',
  '/project/app.js',
  'hello',
  'world'
]
```

---

## Practical Example

```javascript
const name = process.argv[2];

console.log(`Hello ${name}`);
```

Run:

```bash
node app.js Yash
```

Output:

```text
Hello Yash
```

---

# Environment Variables

Environment variables store configuration values outside the application code.

Examples:

- Database URLs
- API Keys
- Secrets
- Port Numbers

---

## Accessing Environment Variables

```javascript
console.log(process.env);
```

---

## Example

```javascript
console.log(process.env.PATH);
```

---

## Common Usage

```javascript
const PORT = process.env.PORT || 3000;
```

This means:

- Use PORT if available
- Otherwise use 3000

---

# Timers in Node.js

Timers are global functions used to schedule execution.

---

# setTimeout()

Executes once after a specified delay.

Syntax:

```javascript
setTimeout(callback, delay);
```

Example:

```javascript
setTimeout(() => {
    console.log("Executed");
}, 2000);
```

Output after 2 seconds:

```text
Executed
```

---

# clearTimeout()

Cancels a timeout.

Example:

```javascript
const timer = setTimeout(() => {
    console.log("Executed");
}, 2000);

clearTimeout(timer);
```

Nothing is printed.

---

# setInterval()

Executes repeatedly after a fixed interval.

Example:

```javascript
setInterval(() => {
    console.log("Running");
}, 1000);
```

Output:

```text
Running
Running
Running
...
```

---

# clearInterval()

Stops an interval.

Example:

```javascript
const id = setInterval(() => {
    console.log("Running");
}, 1000);

clearInterval(id);
```

---

# setImmediate()

Schedules execution after the current event loop phase.

Example:

```javascript
setImmediate(() => {
    console.log("Immediate");
});
```

---

## Use Case

Useful when a task should execute after the current operation completes.

---

# process.nextTick()

Schedules a callback to execute before the next event loop iteration.

Example:

```javascript
process.nextTick(() => {
    console.log("Next Tick");
});
```

---

## Example

```javascript
console.log("Start");

process.nextTick(() => {
    console.log("Tick");
});

console.log("End");
```

Output:

```text
Start
End
Tick
```

---

# process.nextTick() vs setImmediate()

Example:

```javascript
setImmediate(() => {
    console.log("Immediate");
});

process.nextTick(() => {
    console.log("Next Tick");
});
```

Output:

```text
Next Tick
Immediate
```

Reason:

`process.nextTick()` has higher priority.

---

# Browser vs Node.js Global Environment

| Feature | Browser | Node.js |
|----------|----------|----------|
| Global Object | window | global |
| DOM Access | Yes | No |
| File System Access | No | Yes |
| process Object | No | Yes |
| __dirname | No | Yes |
| __filename | No | Yes |

---

# Common Interview Questions

## What is the Node.js Runtime Environment?

Node.js is a JavaScript runtime environment that allows JavaScript execution outside a browser.

---

## What is a Global Object?

A global object is accessible throughout the application without importing it.

---

## What is the difference between __dirname and __filename?

`__dirname` returns the directory path.

`__filename` returns the complete file path.

---

## What is process.argv?

It is used to access command-line arguments passed while executing a Node.js program.

---

## What is process.env?

It contains environment variables available to the application.

---

## Difference between setTimeout() and setInterval()?

setTimeout() executes once.

setInterval() executes repeatedly.

---

## Difference between process.nextTick() and setImmediate()?

process.nextTick() executes before the next event loop iteration.

setImmediate() executes in a later event loop phase.

---

# Key Takeaways

- Node.js provides several built-in global objects.
- `global` is the top-level object in Node.js.
- `__dirname` returns the current directory path.
- `__filename` returns the current file path.
- `process` provides information about the running Node.js process.
- `process.argv` is used for command-line arguments.
- `process.env` is used for environment variables.
- Timers include `setTimeout()`, `setInterval()`, and `setImmediate()`.
- `process.nextTick()` executes before the next event loop cycle.