// Assignment 1

function calcArea(length, width) {
    return length*width;
};

const calcPerimeter = function(length, width) {
    return 2*(length + width);
};

const calcDiagonal = (length, width) => {
    return Math.sqrt(length * length + width * width);
};

let length = 5;
let width = 3;

console.log("=== Rectangle Calculations ===");
console.log(`Length: ${length}, Width: ${width}`);
console.log(`Area: ${calcArea(length, width)}`);
console.log(`Perimeter: ${calcPerimeter(length, width)}`);
console.log(`Diagonal: ${calcDiagonal(length, width).toFixed(2)}`);