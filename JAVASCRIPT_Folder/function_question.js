//------------------------------------------------------------------------------
function printSum(num1, num2) {
    console.log("Num1 is ", num1)
    console.log("Num2 is", num2)
    return num1 + num2
}

console.log("The sum of two is ", printSum(34, 34))

//--------------------------------------------------------------------------------
function printSquare(num1) {
    return num1 * num1
}

console.log("The square of a number is", printSquare(2))
//-----------------------------------------------------------------------------------

function even_Or_Odd(num1) {
    if (num1 % 2 == 0) {
        console.log(`${num1} is even number`);
    }
    else {
        console.log(`${num1} is odd number`);
    }

}

even_Or_Odd(12)
//---------------------------------------------------------------------------------

function even_Or_Odd(num1) {
    if (num1 % 2 == 0) {
        return num1 + " is Even";
    }
    else {
        return num1 + " is Odd";
    }
}

console.log(even_Or_Odd(10));
console.log(even_Or_Odd(7));
//-----------------------------------------------------------------------------------
function printMax(num1, num2) {
    if (num1 > num2) {
        return num1 + " is greatest number"
    }
    else if (num2 > num1) {
        return num2 + " is greatest number"
    }
    else {
        return " Both numbers are equal";
    }

}
console.log(printMax(12, 34))
console.log(printMax(12, 12))
console.log(printMax(124, 34))
//-------------------------------------------------------------------------------------

function TemperatureConvert(cels) {
    console.log("The Celsius is", cels)
    return (cels * 9 / 5) + 32;

}

console.log("The fahrenheit is ", TemperatureConvert(25))
//----------------------------------------------------------------------------------
function Factorial(num) {
    let fact = 1;
    for (let i = 1; i <= num; i++) {
        fact = fact * i;
    }
    return fact;
}
//let number = prompt("Enter a number to find factorial: ");
//number = parseInt(number);
console.log("The factorial is", Factorial(5));
//--------------------------------------------------------------------------------

function printTable(num) {
    let table;
    for (let i = 1; i <= 10; i++) {
        console.log(`${num} * ${i} = ${num * i}`);
    }
}
// let number = prompt("Enter a number : ");
// number = parseInt(number);
printTable(6)
//-----------------------------------------------------------------------------------

function print_upperCase(str) {
    return str.toUpperCase();
}

console.log("The UpperCase String is", print_upperCase("sahil raj"));
//-----------------------------------------------------------------------------------

function print_lowercase(str) {
    return str.toLowerCase();
}
console.log("The lowerCase String is", print_lowercase("SAHIL RAJ"));

//--------------------------(...) rest function method-----------------------------------------
function printsum(...val) {
 console.log(val)
}
printsum(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1);