//var, let and const

//var has been relegated to legacy code

var x = 1;
var x = 2; //no error   

console.log(x); //2
 
//let and const are block scoped and cannot be redeclared

let x = 1;
let x = 2; //error: Identifier 'x' has already been declared
console.log(x); //1 

const x = 1;
x = 2; //error: Assignment to constant variable.

console.log(x); //

//Global scope
var x = 1; //global variable
let y = 2; //global variable
//const z = 3; //global variable

//Local scope ==> block scope and function scope



//local scope
function myFunction() {
    const z = 6; //function scoped variable 
    console.log(y); 

//block scope
    {
    let y = 4; //block scoped variable
    console.log(y); //4
    }  
}

myFunction(); 

//Another example of scope
var x = 1; // function scoped variable
let y = 2; // block scoped variable
const z = 3; 

console.log(`global: ${x}`); //1
console.log(`global: ${y}`); //2
console.log(`global: ${z}`); //3

function myFunc() { 
    var x = 10; // function scoped variable
    /* let y = 20; // block scoped variable */
    const z = 5; // block scoped variable
{
    let x = 100; // function scoped variable
    const z = 50; // block scoped variable
    console.log(`block: ${x}`); //1
    console.log(`block: ${y}`); //2
    console.log(`block: ${z}`); //3
}
    console.log(`function: ${x}`); //1
    console.log(`function: ${y}`);  
    console.log(`function: ${z}`); //3
}

myFunc();

// Great practice to use const by default and only use let when you need to reassign a variable. Avoid using var to prevent unintended consequences of variable hoisting and redeclaration.