# Arrow Functions: Implicit and Explicit Return

## Introduction

Arrow Functions were introduced in ES6 (ECMAScript 2015) as a shorter and cleaner way of writing functions in JavaScript.

They are widely used in modern JavaScript, Node.js, React, and other frameworks because they provide concise syntax and better readability.

---

# Traditional Function

Before ES6, functions were commonly written as:

```javascript
function add(a, b) {
    return a + b;
}
```

Calling the function:

```javascript
console.log(add(3, 5));
```

Output:

```text
8
```

---

# Arrow Function Syntax

Equivalent Arrow Function:

```javascript
const add = (a, b) => {
    return a + b;
};
```

Calling the function:

```javascript
console.log(add(3, 5));
```

Output:

```text
8
```

---

# General Syntax

## No Parameters

```javascript
const greet = () => {
    console.log("Hello");
};
```

---

## One Parameter

Parentheses are optional.

```javascript
const square = num => {
    return num * num;
};
```

Equivalent:

```javascript
const square = (num) => {
    return num * num;
};
```

---

## Multiple Parameters

Parentheses are mandatory.

```javascript
const add = (a, b) => {
    return a + b;
};
```

---

# Explicit Return

An Explicit Return occurs when the `return` keyword is written manually inside the function body.

Syntax:

```javascript
const add = (a, b) => {
    return a + b;
};
```

Execution:

```javascript
console.log(add(10, 5));
```

Output:

```text
15
```

---

## Why is it Called Explicit Return?

Because the programmer explicitly instructs JavaScript what value should be returned.

```javascript
return a + b;
```

The return statement is clearly visible.

---

# Characteristics of Explicit Return

- Uses curly braces `{ }`
- Requires the `return` keyword
- Suitable for multiple statements
- Easier to debug for complex logic

---

## Example

```javascript
const calculateTotal = (price, tax) => {
    const total = price + tax;

    console.log("Calculating total...");

    return total;
};
```

Output:

```javascript
console.log(calculateTotal(100, 18));
```

```text
Calculating total...
118
```

---

# Implicit Return

An Implicit Return occurs when the function contains a single expression and JavaScript automatically returns the result.

Syntax:

```javascript
const add = (a, b) => a + b;
```

No curly braces.

No return keyword.

---

## Example

```javascript
const multiply = (a, b) => a * b;

console.log(multiply(4, 5));
```

Output:

```text
20
```

---

## What Happens Internally?

JavaScript treats:

```javascript
const multiply = (a, b) => a * b;
```

as:

```javascript
const multiply = (a, b) => {
    return a * b;
};
```

The return statement is inserted automatically.

---

# Characteristics of Implicit Return

- No curly braces
- No return keyword
- Only one expression
- Cleaner syntax
- Commonly used in modern JavaScript

---

# Explicit vs Implicit Return

| Explicit Return | Implicit Return |
|---------------|----------------|
| Uses `{}` | No `{}` |
| Requires `return` | No `return` |
| Supports multiple statements | Single expression only |
| More verbose | More concise |
| Better for complex logic | Better for simple logic |

---

## Example Comparison

### Explicit Return

```javascript
const square = (num) => {
    return num * num;
};
```

---

### Implicit Return

```javascript
const square = num => num * num;
```

Both produce:

```text
25
```

for:

```javascript
console.log(square(5));
```

---

# When to Use Implicit Return

Use Implicit Return when:

- Function contains only one expression
- Logic is simple
- Readability is improved

Example:

```javascript
const double = num => num * 2;

const isEven = num => num % 2 === 0;

const greet = name => `Hello ${name}`;
```

---

# When to Use Explicit Return

Use Explicit Return when:

- Multiple statements are needed
- Variables are created
- Loops or conditions are used
- Logging is required

Example:

```javascript
const calculateDiscount = (price) => {

    console.log("Calculating discount");

    const discount = price * 0.1;

    return price - discount;
};
```

---

# Common Mistake

Many beginners forget the return statement.

Incorrect:

```javascript
const add = (a, b) => {
    a + b;
};
```

Output:

```text
undefined
```

Reason:

Because curly braces create a function body and JavaScript expects an explicit return.

Correct:

```javascript
const add = (a, b) => {
    return a + b;
};
```

---

# Returning Objects

This is a frequently asked interview question.

---

## Incorrect

```javascript
const getUser = () => {
    name: "Yash";
};
```

Output:

```text
undefined
```

Reason:

JavaScript interprets `{}` as a function block.

---

## Correct

```javascript
const getUser = () => ({
    name: "Yash"
});
```

Output:

```javascript
{
    name: "Yash"
}
```

Wrapping the object inside parentheses tells JavaScript to return the object.

---

# Examples

## Example 1

```javascript
const add = (a, b) => a + b;

console.log(add(3, 5));
```

Output:

```text
8
```

---

## Example 2

```javascript
const square = num => num * num;

console.log(square(6));
```

Output:

```text
36
```

---

## Example 3

```javascript
const sayHello = () => console.log("Hello");
```

Calling:

```javascript
sayHello();
```

Output:

```text
Hello
```

---

## Example 4

```javascript
const subtract = (a, b) => {
    return a - b;
};

console.log(subtract(10, 4));
```

Output:

```text
6
```

---

# Interview Questions

## What is an Arrow Function?

An Arrow Function is a shorter syntax for writing functions introduced in ES6.

---

## What is Implicit Return?

When an Arrow Function automatically returns the result of a single expression without using the return keyword.

Example:

```javascript
const add = (a, b) => a + b;
```

---

## What is Explicit Return?

When a function explicitly returns a value using the return keyword.

Example:

```javascript
const add = (a, b) => {
    return a + b;
};
```

---

## Can Implicit Return Be Used With Multiple Statements?

No.

Implicit Return only works for a single expression.

---

## Why Does This Return Undefined?

```javascript
const add = (a, b) => {
    a + b;
};
```

Because curly braces create a function body and no return statement is provided.

---

## How Do You Return an Object Using Implicit Return?

```javascript
const getUser = () => ({
    name: "Yash"
});
```

The object must be wrapped inside parentheses.

---

# Key Takeaways

- Arrow Functions were introduced in ES6.
- Explicit Return uses the `return` keyword.
- Implicit Return automatically returns a single expression.
- Implicit Return cannot contain multiple statements.
- Curly braces require an explicit return statement.
- Returning objects with Implicit Return requires parentheses.
- Arrow Functions are heavily used in modern JavaScript and Node.js applications.