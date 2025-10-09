// Assignment 3
// 1. Create a function that prints multiplication table
function multiplicationTable(number) {
    console.log(`=== Multiplication Table for ${number} ===`);
    for (let i = 1; i <= 10; i++) {
        console.log(`${number} x ${i} = ${number * i}`);
    }
};

// 2. Create a function that finds the sum of all numbers in an array
function sumArray(numbers) {
    let sum = 0;
    for (let num of numbers) {
        sum += num;
    }
    return sum;
};

// 3. Create a function that finds the largest number in an array
function findLargest(numbers) {
    let largest = numbers[0];
    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > largest) {
            largest = numbers[i];
        }
    }
    return largest;
};

// 4. Create a function that prints numbers 1 to 100, but skips multiples of 7
function printNumbersSkipSeven() {
    for (let i = 0; i <= 100; i++) {
        if (i % 7 === 0) {
            continue;
        }
        console.log(i)
    }
};

// 5. Test all functions
console.log("=== Loop Practice ===");
multiplicationTable(5);

console.log("\n=== Array Sum ===");
const testNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(`Sum of ${testNumbers}: ${sumArray(testNumbers)}`);

console.log("\n=== Find Largest ===");
console.log(`Largest in ${testNumbers}: ${findLargest(testNumbers)}`);

console.log("\n=== Numbers 1-100 (skip multiples of 7) ===");
printNumbersSkipSeven();