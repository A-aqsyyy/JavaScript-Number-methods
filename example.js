
// Combined Example 1

let price = "99.567";
let num = Number(price);
let fixed = num.toFixed(1);
let exp = num.toExponential(2);
console.log(num);
console.log(fixed);
console.log(exp);

// Combined Example 2

let value = "45.89kg";
let num = parseFloat(value);
let intVal = parseInt(value);
console.log(num);
console.log(intVal);

// Final Challenge

let value = "123.456px";
let num = parseFloat(value);
console.log(num.toFixed(1));
// What will be the output?
// 123.5