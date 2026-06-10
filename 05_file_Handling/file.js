const fs = require("fs");

//Sync...
// fs.writeFileSync("./test.txt","Hey there");

//Async...
// fs.writeFile("./test.txt","Hey there",(err)=>{});

//Sync...
// const result = fs.readFileSync("./contacts.txt","utf-8");
// console.log(result);

//Async...
// const result = fs.readFile("./contacts.txt","utf-8",(err,result)=>{
//     if(err) {
//         console.log("error",err);
//     } else{
//         console.log(result);
//     }
// });

//Sync...
fs.appendFileSync("./test.txt",new Date().getDate().toLocaleString());

// //Sync...
// fs.cpSync("contacts.txt","newContact");

// //Async...
// fs.cp("contacts.txt","newContact",(err)=>{});

// //Deleting File
// fs.unlinkSync("./newContact");

//getting statistics of file
// const stats = fs.statSync("./test.txt");
// console.log(stats);

console.log(fs.statSync("./test.txt").isFile());