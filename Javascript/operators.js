///Arithemtic operators
let a=18;
let b=5;
console.log(a+b)//23
console.log(a-b)//13
console.log(a*b)//90
console.log(a/b)//3.6
console.log(a%b)//3
console.log(a**b)//1889568
console.log(a++)//18
console.log(b++)//5
console.log(a--)//19
console.log(b--)//6

///comparison operators :used to compare
console.log(a==b)//false
console.log(a===b)//false
console.log(a!=b)//true
console.log(a!==b)//true
console.log(a>b)//true
console.log(a<b)//false
console.log(a>=b)//true
console.log(a<=b)//false

///logical operators: used to combine conditions
let age = 21
console.log(age>18 && age<25)//true
console.log(age||18)//21
console.log(age != 25)//true

///Assignment operator
let x=18
console.log(x+=2)//20
console.log(x-=2)//20-2=18
console.log(x*=1)//18*1=18
console.log(x/=6)//18/6=3

//Ternary operator
let age1 = 21;
let result = age >= 18 ? "Eligible" : "Not Eligible";
console.log(result);