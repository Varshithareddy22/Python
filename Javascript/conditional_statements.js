//these allows program to make decisions
//if statement 
let runs = 118
if (runs>=100) {
    console.log("Century")
}
//if-else statement
else{
    console.log("Out")
}

///else-if statement: used when multiple conditions
let marks = 88
if (marks >=80){
    console.log("A Grade")
}
else if (marks >=70){
    console.log("B Grade")
}
else if(marks >=60){
    console.log("C Grade")
}
else {
    console.log("Fail")
}

///switch statements
let day = 5
switch (day) {
    case 1:
        console.log("Sunday")
        break;
    case 2:
        console.log("Monday")
        break;
    case 3:
        console.log("Tuesday")
        break;
    default:
        console.log("Invalid")        
}