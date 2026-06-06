# Predefined (Core) Modules in Node.js

## Introduction

Node.js provides several built-in modules known as Core Modules or Predefined Modules.

These modules are included with Node.js by default and do not require installation through npm.

They provide functionalities such as:

- File Handling
- HTTP Server Creation
- Path Manipulation
- Operating System Information
- Event Handling
- Cryptography
- Stream Processing
- URL Processing

Since these modules are already part of Node.js, they can be imported directly using `require()`.

Example:

```javascript
const fs = require("fs");
```

No installation is required.

---

# What are Core Modules?

Core Modules are modules that are bundled with the Node.js runtime.

Example:

```javascript
const path = require("path");
```

Unlike third-party modules:

```javascript
const express = require("express");
```

Core modules work immediately after Node.js installation.

---

# Why are Core Modules Important?

Core modules provide the fundamental building blocks of Node.js applications.

They help developers:

- Read and write files
- Create servers
- Work with operating system resources
- Handle events
- Process streams
- Encrypt data

Almost every Node.js application uses one or more core modules.

---

# Core Module Categories

```text
Node.js Core Modules
│
├── File System
├── Path
├── Operating System
├── HTTP
├── Events
├── Streams
├── URL
├── Crypto
├── Buffer
├── Timers
├── Process
└── Utilities
```

---

# 1. fs Module (File System)

Used for file and directory operations.

Import:

```javascript
const fs = require("fs");
```

Common Tasks:

- Read files
- Write files
- Delete files
- Rename files
- Create folders

Example:

```javascript
const fs = require("fs");

fs.writeFileSync("data.txt", "Hello Node.js");
```

---

# 2. path Module

Used for handling file and directory paths.

Import:

```javascript
const path = require("path");
```

Example:

```javascript
const path = require("path");

console.log(path.basename(__filename));
```

Output:

```text
app.js
```

---

# 3. os Module

Provides operating system information.

Import:

```javascript
const os = require("os");
```

Example:

```javascript
const os = require("os");

console.log(os.platform());
```

Output:

```text
win32
```

---

# 4. http Module

Used for creating web servers.

Import:

```javascript
const http = require("http");
```

Example:

```javascript
const http = require("http");

const server = http.createServer((req, res) => {
    res.end("Hello World");
});

server.listen(3000);
```

---

# 5. events Module

Used for Event-Driven Programming.

Import:

```javascript
const EventEmitter = require("events");
```

Example:

```javascript
const EventEmitter = require("events");

const emitter = new EventEmitter();

emitter.on("greet", () => {
    console.log("Hello");
});

emitter.emit("greet");
```

Output:

```text
Hello
```

---

# 6. stream Module

Used for processing data in chunks.

Benefits:

- Reduced memory usage
- Faster processing
- Better performance

Import:

```javascript
const stream = require("stream");
```

Common Usage:

- File Streaming
- Video Streaming
- Data Transfer

---

# 7. url Module

Used for parsing URLs.

Import:

```javascript
const url = require("url");
```

Example:

```javascript
const url = require("url");

const myURL = new URL(
    "https://example.com/products?id=10"
);

console.log(myURL.hostname);
```

Output:

```text
example.com
```

---

# 8. crypto Module

Provides cryptographic functionality.

Import:

```javascript
const crypto = require("crypto");
```

Uses:

- Password Hashing
- Encryption
- Authentication
- Token Generation

Example:

```javascript
const crypto = require("crypto");

const hash = crypto
    .createHash("sha256")
    .update("hello")
    .digest("hex");

console.log(hash);
```

---

# 9. buffer Module

Used for handling binary data.

Import:

```javascript
const Buffer = require("buffer").Buffer;
```

Example:

```javascript
const buffer = Buffer.from("Hello");

console.log(buffer);
```

Output:

```text
<Buffer 48 65 6c 6c 6f>
```

---

# 10. process Object

Provides information about the currently running Node.js process.

Example:

```javascript
console.log(process.version);
```

Output:

```text
v22.16.0
```

---

# 11. Timers

Available globally.

Examples:

```javascript
setTimeout();
setInterval();
setImmediate();
```

Example:

```javascript
setTimeout(() => {
    console.log("Executed");
}, 2000);
```

---

# Frequently Used Core Modules

| Module | Usage Frequency |
|----------|----------------|
| fs | Very High |
| path | Very High |
| http | Very High |
| events | High |
| os | High |
| crypto | High |
| stream | High |
| url | Medium |
| buffer | Medium |

---

# Core Modules vs Third-Party Modules

| Core Modules | Third-Party Modules |
|-------------|-------------------|
| Built into Node.js | Installed via npm |
| No installation required | Installation required |
| Maintained by Node.js | Maintained by community |
| Available immediately | Must be downloaded |

Example:

Core Module:

```javascript
const fs = require("fs");
```

Third-Party Module:

```javascript
const express = require("express");
```

Requires:

```bash
npm install express
```

---

# Common Interview Questions

## What are Core Modules in Node.js?

Core Modules are predefined modules bundled with Node.js that provide built-in functionality without requiring installation.

---

## Do Core Modules Require npm Installation?

No.

They are included with Node.js by default.

---

## Which Core Module is Used for File Operations?

```javascript
fs
```

---

## Which Core Module is Used for Creating Servers?

```javascript
http
```

---

## Which Core Module is Used for Path Manipulation?

```javascript
path
```

---

## Which Core Module Provides Operating System Information?

```javascript
os
```

---

## Which Core Module is Used for Cryptography?

```javascript
crypto
```

---

# Key Takeaways

- Core Modules are built into Node.js.
- No installation is required.
- Imported using `require()`.
- Most important modules are:
  - fs
  - path
  - os
  - http
  - events
  - crypto
- Core Modules form the foundation of Node.js development.
- Understanding Core Modules is essential before learning Express.js and backend development.