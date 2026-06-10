const fs = require("fs");

// //Sync...
// fs.writeFileSync("./test.txt","Hey there");

//Async...
fs.writeFile("./test.txt","Hey there",(err)=>{});