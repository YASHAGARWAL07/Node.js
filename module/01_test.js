/*
Currently testing:

METHOD 5
Export Multiple Values
*/

// Importing entire exported object

const data = require("./module_fundamentals");

console.log(data);

// Accessing functions

console.log(data.add(10, 5));

console.log(data.sub(10, 5));

console.log(data.mul(10, 5));

console.log(data.div(10, 5));

// Accessing variables

console.log(data.appName);

console.log(data.version);

// Accessing object

console.log(data.student);

console.log(data.student.name);

// Accessing class

const user1 = new data.User("Yash");

user1.display();

/*
Alternative Import Style

const {
    add,
    sub,
    student,
    User
} = require("./module_fundamentals");

console.log(add(5,3));

console.log(student.name);

const user = new User("Yash");

user.display();
*/
