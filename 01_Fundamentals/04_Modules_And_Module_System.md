# Modules and Module System in Node.js

## Introduction

As applications grow larger, writing all code inside a single file becomes difficult to manage, debug, and maintain.

Node.js solves this problem using a Module System.

A module is simply a JavaScript file containing related code that can be reused in other files.

Modules help developers organize code into smaller, manageable, and reusable units.

---

# What is a Module?

A Module is a reusable block of code stored in a separate file.

Example:

```text
project/
│
├── app.js
└── math.js
```

math.js

```javascript
function add(a, b) {
    return a + b;
}

module.exports = add;
```

app.js

```javascript
const add = require('./math');

console.log(add(10, 20));
```

Output:

```text
30
```

In this example:

- math.js is a module
- app.js imports and uses the module

---

# Why Do We Need Modules?

Imagine an e-commerce application.

Without modules:

```text
app.js
│
├── Authentication Logic
├── Database Logic
├── Payment Logic
├── Product Logic
├── User Logic
└── Order Logic
```

The file can easily become thousands of lines long.

Problems:

- Difficult to maintain
- Difficult to debug
- Difficult to scale
- Difficult for teams to collaborate

Using modules:

```text
project/
│
├── auth.js
├── database.js
├── payment.js
├── products.js
├── users.js
└── app.js
```

Each file handles a specific responsibility.

This approach follows:

```text
Separation of Concerns (SoC)
```

---

# Advantages of Modules

## Code Reusability

Write once and use multiple times.

Example:

```javascript
const add = require('./math');
```

The same module can be used in many files.

---

## Better Maintainability

Smaller files are easier to understand and modify.

---

## Better Scalability

Applications can grow without becoming difficult to manage.

---

## Team Collaboration

Different developers can work on different modules simultaneously.

---

## Encapsulation

Variables inside a module remain private unless exported.

---

# Types of Modules in Node.js

Node.js modules are classified into three categories.

```text
Modules
│
├── Core Modules
├── Custom Modules
└── Third-Party Modules
```

---

# 1. Core Modules

Core Modules are built into Node.js.

No installation is required.

Example:

```javascript
const fs = require('fs');
const path = require('path');
const os = require('os');
```

---

## Common Core Modules

| Module | Purpose |
|----------|----------|
| fs | File System Operations |
| path | Path Manipulation |
| os | Operating System Information |
| http | HTTP Server Creation |
| events | Event Handling |
| crypto | Cryptographic Functions |
| stream | Stream Processing |
| url | URL Processing |

---

## Example

```javascript
const os = require('os');

console.log(os.platform());
```

Output:

```text
win32
```

---

# 2. Custom Modules

Custom Modules are created by developers.

Example:

```text
project/
│
├── app.js
└── calculator.js
```

calculator.js

```javascript
function add(a, b) {
    return a + b;
}

module.exports = add;
```

app.js

```javascript
const add = require('./calculator');

console.log(add(5, 3));
```

Output:

```text
8
```

---

# 3. Third-Party Modules

These modules are created by the community and published on npm.

Examples:

- Express
- Mongoose
- Lodash
- Axios
- Dotenv

Installation:

```bash
npm install express
```

Import:

```javascript
const express = require('express');
```

---

# CommonJS Module System

Node.js originally uses the CommonJS Module System.

Key Components:

```text
require()
module.exports
exports
```

Most existing Node.js applications still use CommonJS.

---

# require()

Used to import a module.

Syntax:

```javascript
const moduleName = require('module');
```

Example:

```javascript
const fs = require('fs');
```

---

## Importing Custom Modules

Directory Structure:

```text
project/
│
├── app.js
└── greet.js
```

greet.js

```javascript
function greet(name) {
    return `Hello ${name}`;
}

module.exports = greet;
```

app.js

```javascript
const greet = require('./greet');

console.log(greet("Yash"));
```

Output:

```text
Hello Yash
```

---

# Understanding './'

This is a very common beginner confusion.

```javascript
require('./math');
```

`./` means:

```text
Current Directory
```

Examples:

```javascript
require('./math');
require('./utils/helper');
```

Without `./`:

```javascript
require('express');
```

Node.js searches inside:

```text
node_modules/
```

---

# module.exports

Used to export data from a module.

Syntax:

```javascript
module.exports = value;
```

Example:

```javascript
function add(a, b) {
    return a + b;
}

module.exports = add;
```

---

# Exporting Multiple Values

math.js

```javascript
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

module.exports = {
    add,
    subtract
};
```

app.js

```javascript
const math = require('./math');

console.log(math.add(10, 5));
console.log(math.subtract(10, 5));
```

Output:

```text
15
5
```

---

# Destructuring Imported Modules

Instead of:

```javascript
const math = require('./math');

console.log(math.add(10, 5));
```

Use:

```javascript
const { add, subtract } = require('./math');

console.log(add(10, 5));
```

This is cleaner and commonly used.

---

# exports Keyword

Node.js provides a shorthand syntax.

Example:

```javascript
exports.add = (a, b) => a + b;

exports.subtract = (a, b) => a - b;
```

Import:

```javascript
const math = require('./math');
```

Usage:

```javascript
console.log(math.add(10, 5));
```

---

# exports vs module.exports

Initially:

```javascript
exports === module.exports
```

Output:

```text
true
```

However:

### Correct

```javascript
exports.add = (a, b) => a + b;
```

### Incorrect

```javascript
exports = (a, b) => a + b;
```

This breaks the connection.

Use:

```javascript
module.exports = (a, b) => a + b;
```

instead.

---

# Module Scope

Every module has its own scope.

Variables inside a module are private unless exported.

file1.js

```javascript
const secret = "Hidden";
```

file2.js

```javascript
console.log(secret);
```

Output:

```text
ReferenceError
```

Reason:

Modules do not share scope.

---

# Module Wrapper Function

Node.js wraps every module inside a function.

Your code:

```javascript
console.log("Hello");
```

Internally becomes:

```javascript
(function(exports, require, module, __filename, __dirname) {

    console.log("Hello");

});
```

---

# Why Does Node.js Use Module Wrapper?

Benefits:

- Private Scope
- Module Isolation
- Access to require()
- Access to exports
- Access to __dirname
- Access to __filename

---

# Module Caching

Node.js loads a module only once.

Example:

counter.js

```javascript
console.log("Module Loaded");

module.exports = {};
```

app.js

```javascript
require('./counter');
require('./counter');
require('./counter');
```

Output:

```text
Module Loaded
```

Only once.

---

# Benefits of Module Caching

- Improved Performance
- Reduced Memory Usage
- Faster Execution

---

# ES Modules (ESM)

Modern JavaScript introduced ES Modules.

Uses:

```javascript
import
export
```

instead of:

```javascript
require()
module.exports
```

---

# Exporting Using ES Modules

math.js

```javascript
export function add(a, b) {
    return a + b;
}
```

---

# Importing Using ES Modules

app.js

```javascript
import { add } from './math.js';

console.log(add(10, 20));
```

---

# Enabling ES Modules

package.json

```json
{
    "type": "module"
}
```

OR

Use:

```text
.mjs
```

extension.

---

# CommonJS vs ES Modules

| CommonJS | ES Modules |
|-----------|------------|
| require() | import |
| module.exports | export |
| Dynamic Loading | Static Analysis |
| Older System | Modern Standard |
| Default in Older Projects | Preferred in New Projects |

---

# Best Practices

## One Responsibility Per Module

Good:

```text
auth.js
database.js
payment.js
```

Bad:

```text
everything.js
```

---

## Use Meaningful Names

Good:

```text
userController.js
authService.js
databaseConnection.js
```

Bad:

```text
file1.js
temp.js
```

---

## Export Only Required Items

Do not expose unnecessary variables or functions.

---

# Common Interview Questions

## What is a Module?

A reusable JavaScript file containing related functionality.

---

## Why are Modules Used?

To improve:

- Reusability
- Maintainability
- Scalability
- Code Organization

---

## What are the Types of Modules in Node.js?

1. Core Modules
2. Custom Modules
3. Third-Party Modules

---

## What is require()?

A CommonJS function used to import modules.

---

## What is module.exports?

Used to expose variables, objects, or functions from a module.

---

## Difference Between exports and module.exports?

exports is a reference to module.exports.

module.exports is the actual object returned by require().

---

## What is Module Caching?

Node.js loads a module once and stores it in memory.

Subsequent imports use the cached version.

---

## What is Module Scope?

Variables inside a module remain private unless exported.

---

## What is the Module Wrapper Function?

Node.js wraps every module in a function to provide:

- require
- exports
- module
- __dirname
- __filename

and create isolated scope.

---

## Difference Between CommonJS and ES Modules?

CommonJS uses:

```javascript
require()
module.exports
```

ES Modules use:

```javascript
import
export
```

---

# Key Takeaways

- A module is a reusable JavaScript file.
- Node.js supports Core, Custom, and Third-Party Modules.
- CommonJS uses require() and module.exports.
- ES Modules use import and export.
- Every module has its own scope.
- Node.js wraps modules inside a Module Wrapper Function.
- Modules are cached after the first load.
- Modern applications increasingly use ES Modules.