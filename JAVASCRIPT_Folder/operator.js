console.log("arithmetic");
let num1 = 50;
let num2 = 5;
let a = 5;
let b = 2;
let sum = num1 + num2;
let sub = num1 - num2;
let multi = num1 * num2;
let div = num1 / num2;
let pow = num1 ** num2
console.log('The Sum of Two Number is ', sum);
console.log('The Substract of Two Number is ', sub);
console.log('The Multiple of Two Number is ', multi);
console.log('The Divide of Two Number is ', div);
console.log('The Power of Two Number is ', pow);

console.log("unary");
console.log("++")
console.log(a++);
console.log(a);
console.log(++b);
console.log(b);
console.log("--")
console.log(a--);
console.log(a);
console.log(--b);
console.log(b);

console.log("comparison");
let age = 19;
console.log(age > 18);
console.log(age < 18);
console.log(age >= 18);
console.log(age <= 18);
console.log(age == 18);
console.log(age = !19);

console.log("comparison for non-number");
console.log('a' > 'A');
console.log('a' < 'A'); //unicode compare 

console.log('Logical operator');
let x = 6;
let y = 9;
let z = 10;
console.log(' AND && operator');
if (x <= y && y >= z) {
    console.log("true")
}
else {
    console.log('false')
}
console.log('OR || operator');
if (z <= y || y >= x) {
    console.log("true")
}
else {
    console.log('false');
}
console.log('Not ! operator')
if (!(x <= y && y <= z)) {
    console.log("true");
}
else {
    console.log('false');
}