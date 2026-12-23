// auto conversion
console.log("2" > 1);
console.log("02" > 1);


// null
console.log(null > 0);
console.log(null == 0);
console.log(null >= 0); //gives true

// undefiend 

console.log(undefined > 0);
console.log(undefined == 0); // all false
console.log(undefined >= 0);

// === -> strict check

console.log("2" === 2); //false, check data type too 
