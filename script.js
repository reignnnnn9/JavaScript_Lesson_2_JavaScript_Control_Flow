// ---Function Declarations---
// Syntax: function name(parameters) {code here}
function greet(name) {
    console.log(`Hello, ${name}`); // This lets Mary print in terminal
    return `Hello, ${name}`;
}

// Calling the function
greet("Nami")
console.log(greet("Zoro"));

// ---Function Expressions---
// Syntax: const name = function(parameters) {code here}
const greetExpression = function(name) {
    return `Hello, ${name}`;
};

// Calling the function
console.log(greetExpression("Robin"));

// ---Arrow Functions (ES6+)---
// Syntax: const name = (parameters) => {code here}
const greetArrow = (name) => {
    return `Hello, ${name}`;
};
// Shorter syntax for single expressions
const greetShort = name => `Hello, ${name}`;

// Calling the function
console.log(greetArrow("Franky"));
console.log(greetShort("Brook"));

// -------------------------------------------------------------

function add(a, b) {
    return a+b
}
console.log(add(5,3));
console.log(add(9,100));

function greetNew(name = 'Guest', greeting = 'Hello') {
    return `${greeting}, ${name}`;
}

console.log(greetNew());
console.log(greetNew("Luffy"));
console.log(greetNew("Chopper", "Hi"));

function createUser(firstName, lastName, age = 18, isActive = true) {
    return {
        firstName,
        lastName,
        age,
        isActive,
        fullname: `${firstName} ${lastName}`
    };
};

const user = createUser('Rocks', 'Xebec');
console.log(user);

// Functions with return values 
function calculateArea(length, width) {
    return length*width;
}

const area = calculateArea(5,3);
console.log(area);

// Functions without return values (return undefined) 
function logMessage(message) {
    console.log(`[LOG]: ${message}`)
}

const result = logMessage('Hello');
console.log(result);

// Global
let globalVar = 'Im Global';

function scopeDemo() {
    console.log(globalVar); // can access global variables
}
scopeDemo();

// Function Scope
function scopeDemo1() {
    // Function scope variable
    let functionVar = 'Im in the function scope';
    console.log(functionVar);
}
scopeDemo1();

// console.log(functionVar); cannot access variable from outside the function
// errors out

// let blockVar = 'I am now a global variable'
// // Block Scope
// function scopeDemo2() {
//     if (true) {
//         // Block scope variable, only accessible inside this block
//         let blockVar = 'Im in block scope';
//         console.log(blockVar);
//     }
//     console.log(blockVar);
// }
// console.log(blockVar);      // undefined
// console.log(scopeDemo2());  // Im in block scope + Im in block scope + undefined
// console.log(blockVar);      // Im in block scope


// ---Hoisted---
// var is hoisted but not initialized
console.log(hoistedVar); // undefined (not error)
var hoistedVar = 'Im hoisted';

// console.log(letVar); // Error: Cannot access 'letVar' before initialization
let letVar = 'Im not hoisted';

// Function declarations are fully hoisted
console.log(hoistedFunction()); // Works because function is hoisted
function hoistedFunction() {
    return 'Im hoisted';
}

// Function expressions are not hoisted
// console.log(notHoisted()); // Error: Cannot access 'notHoisted' before initialization
const notHoisted = function() {
    return 'Im not hoisted'
}