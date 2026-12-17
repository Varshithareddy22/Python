//type conversion:manually changes the data type
let age = "var21";
let result = Number(age);
console.log(result);  //result will be Nan because their string and number is in input 

let age1 = "21";
let result1 = Number(age1);
console.log(result1);

//type coercion : js automatically converts one datatype into another
console.log("5"+2)//52 "2 became string here"
console.log("5"-2)