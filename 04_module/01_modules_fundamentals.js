/*
MODULE EXPORT METHODS IN NODE.JS

Only ONE export method should be active at a time when using
module.exports directly.

Keep other methods commented for learning purposes.
*/

// ----------------------------------------------------
// Function Definitions
// ----------------------------------------------------

const add = (a, b) => a + b;

const sub = (a, b) => a - b;

const mul = (a, b) => a * b;

const div = (a, b) => a / b;

// ----------------------------------------------------
// Variables
// ----------------------------------------------------

const appName = "Node.js Learning";

const version = "1.0.0";

// ----------------------------------------------------
// Object
// ----------------------------------------------------

const student = {
    name: "Yash",
    college: "Central University of Rajasthan",
    semester: 4
};

// ----------------------------------------------------
// Class
// ----------------------------------------------------

class User {

    constructor(name) {
        this.name = name;
    }

    display() {
        console.log(`User Name: ${this.name}`);
    }

}

// ----------------------------------------------------
// METHOD 1 : Export a Single Function
// ----------------------------------------------------

/*
module.exports = add;

Import:

const add = require("./module_examples");

console.log(add(5, 3));
*/

// ----------------------------------------------------
// METHOD 2 : Export a Single Variable
// ----------------------------------------------------

/*
module.exports = appName;

Import:

const appName = require("./module_examples");

console.log(appName);
*/

// ----------------------------------------------------
// METHOD 3 : Export an Object
// ----------------------------------------------------

/*
module.exports = student;

Import:

const student = require("./module_examples");

console.log(student.name);
*/

// ----------------------------------------------------
// METHOD 4 : Export a Class
// ----------------------------------------------------

/*
module.exports = User;

Import:

const User = require("./module_examples");

const user1 = new User("Yash");

user1.display();
*/

// ----------------------------------------------------
// METHOD 5 : Export Multiple Values
// Most Common Method
// ----------------------------------------------------

module.exports = {
    add,
    sub,
    mul,
    div,
    appName,
    version,
    student,
    User
};

// Import:
//
// const data = require("./module_examples");
//
// console.log(data.add(5,3));
//
// console.log(data.student.name);