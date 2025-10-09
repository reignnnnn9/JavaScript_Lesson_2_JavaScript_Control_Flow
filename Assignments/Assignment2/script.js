// Assignment 2
// 1. Create a function that determines if a number is positive, negative, or zero
function checkNumber(number) {
    if (number == 0) {
        return 'Zero';
    } else if (number > 0) {
        return 'Positive';
    } else {
        return 'Negative';
    }
};

// 2. Create a function that determines the season based on month
function getSeason(month) {
    switch (month) {
        case 1:
            return "Winter";
        case 2:
            return "Winter";
        case 3:
            return "Spring";
        case 4:
            return "Spring";
        case 5:
            return "Spring";
        case 6:
            return "Summer";
        case 7:
            return "Summer";
        case 8:
            return "Summer";
        case 9:
            return "Fall";
        case 10:
            return "Fall";
        case 11:
            return "Fall";
        case 12:
            return "Winter";
    }
};

// // Or could have done
// function getSeason(month) {
//     if (month >= 3 && month <= 5) {
//         return "Spring";
//     } else if (month >= 6 && month <= 8) {
//         return "Summer";
//     } else if (month >= 9 && month <= 11) {
//         return "Fall";
//     } else {
//         return "Winter";
//     }
// }

// 3. Create a function that calculates discount based on age
function calculateDiscount(age, price) {
    return age <= 16 ? 10 : age >= 70 ? 20 : 0
};
// // Or could have done
// function calculateDiscount(age, price) {
//     if (age < 18) {
//         return price * 0.1; // 10% discount
//     } else if (age >= 65) {
//         return price * 0.2; // 20% discount
//     } else {
//         return 0; // No discount
//     }
// };

// 4. Test all functions
console.log("=== Decision Making Practice ===");
console.log("Number check:", checkNumber(5)); // Should be "Positive"
console.log("Number check:", checkNumber(-3)); // Should be "Negative"
console.log("Number check:", checkNumber(0)); // Should be "Zero"

console.log("Season check:", getSeason(6)); // Should be "Summer"
console.log("Season check:", getSeason(12)); // Should be "Winter"

console.log("Discount for 16-year-old, $100:", calculateDiscount(16, 100)); // Should be 10
console.log("Discount for 70-year-old, $100:", calculateDiscount(70, 100)); // Should be 20
console.log("Discount for 30-year-old, $100:", calculateDiscount(30, 100)); // Should be 0