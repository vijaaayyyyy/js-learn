
// primitve data types

// 7 types : String, Number, Boolean, null, undefined, Symbol, BigInt

const str = "hey"
const num = 1234
const bool = false
const isit = null
var und;

const id = Symbol("124")
const anotherid = Symbol("124")

console.log(id == anotherid);

const BigNumb = 2343234543454345009n


//Refrence (Non primitive)

// Array , Objects, Functions

const nums = [1,2,3,4]

const myobj = {
    name : "vijay",
    age : 19,
}

const myFunction = function(){
    console.log("Hello");
    
}

// JavaScript is dynamically typed language








//             ***************STACK AND HEAP MEMORY******************


// stack (primitive), Heap (Non-primitive)

const myname = "vijay" // goes in stack
let anothername = myname // goes in heap

console.log(anothername);
anothername = "vij"
console.log(myname);
console.log(anothername);

let user = {
    email : "user@gmail.com",
    upi : "userybl"
}

let user1 = user

user1.email = "abc@gmail.com"

console.log(user.email);
console.log(user1.email);

