// JavaScript Number Method 1: toString()
// Explanation
// toString() converts a number into a string (text).
let price = 500;
let result = price.toString();

console.log(result);      // "500"
console.log(typeof result); // string
// Small Question
let num = 100;
console.log(num.toString());
// What will be the output?
// "100"



// JavaScript Number Method 2: toFixed()
// Explanation
let price = 99.456;
console.log(price.toFixed(2));
// Output: "99.46"

// Small Question
let num = 12.789;
console.log(num.toFixed(1));
// What will be the output?
// 12.8


// JavaScript Number Method 3: toPrecision()
// Explanation

// toPrecision() formats a number to a specific total length (total digits).
let num = 123.456;
console.log(num.toPrecision(4));
// Output: "123.5"

// Small Question
let num = 45.6789;
console.log(num.toPrecision(3));
// What will be the output?
// 45.7


// JavaScript Number Method 4: Number()
// Number() converts other data types into a number.
let price = "500";
console.log(Number(price));
// Output: 500

// Small Question
let value = "25";
console.log(Number(value) + 5);
// What will be the output?
// 30


// JavaScript Number Method 5: parseInt()
// parseInt() converts a value into a whole number (integer).

let price = "99.75";
console.log(parseInt(price));
// Output: 99

// Small Question
let num = "45px";
console.log(parseInt(num));
// What will be the output?
// 45

// JavaScript Number Method 6: parseFloat()
// parseFloat() converts a value into a decimal number

let price = "99.75rs";
console.log(parseFloat(price));
// Output: 99.75

// Small Question
let value = "12.5kg";
console.log(parseFloat(value));
// What will be the output?
// 12.5

// JavaScript Number Method 7: isNaN()
// isNaN() checks if a value is Not a Number.
console.log(isNaN("hello"));
// Output: true

// Small Question
console.log(isNaN(100));
// What will be the output?
// false


// JavaScript Number Method 8: isFinite()
// isFinite() checks whether a number is finite (not Infinity)
console.log(isFinite(500));
// Output: true

// Small Question
isFinite(Infinity)
// What will be the output?
// false

// JavaScript Number Method 9: valueOf()
// valueOf() returns the original number value.
let num = 500;
console.log(num.valueOf());
// Output: 500

// Small Question
let price = 250;
console.log(price.valueOf());
// What will be the output?
// 250

// JavaScript Number Method 10: toExponential()
// toExponential() converts a number into exponential form.
let num = 5000;
console.log(num.toExponential(2));
// Output: 5.00e+3

// Small Question
let num = 1000;
console.log(num.toExponential(1));
// What will be the output?
// 1.0e+3
