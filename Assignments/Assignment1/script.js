// Assignment 1

function calcArea(a,b) {
    return a*b;
}

const calcPerimeter = function(a,b) {
    return 2*(a+b);
}

const calcDiagonal = (a,b) => {
    return 
}

let length = 5;
let width = 3;

console.log("=== Rectangle Calculations ===");
console.log(`Length: ${length}, Width: ${width}`);
console.log(`Area: ${calcArea(length, width)}`);
console.log(`Perimeter: ${calcPerimeter(length, width)}`);
console.log(`Diagonal: ${calcDiagonal(length, width).toFixed(2)}`);