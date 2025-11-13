//-------------------------------------------------------
function hello() {
    console.log("Hello");
}
//--------------------------------------------------------
function printName() {
    hello();
    console.log("apna college");
}
printName();
//--------------------------------------------------------
function table(num) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${num} *  ${i} = ${num * i}`)
    }
}

table(2);
//--------------------------------------------------

function printPoem() {
    console.log("twinkle twinkle ,little star");
    console.log("how i wonder what you are ")
}
printPoem();
printPoem();

//-------------------------------------------------
function random_number() {
    let rand = Math.floor(Math.random() * 6) + 1;
    console.log(rand);
}

random_number();
random_number();

//-----------------------------------------------------
function average(x, y, z) {
    let avg = (x + y + z) / 3;
    console.log(`The average of 3 number is ${avg}`);
}
average(12, 12, 12);
//---------------------------------
function sum(a, b) {
    return a + b;
}
console.log("the sum of two number is", sum(44, 3));

//-------------------------------------------------------------
function isAdult(age) {
    if (age > 18) {
        return "adult";
    }
    else {
        return "not adult"
    }
}
console.log("this is", isAdult(33));
//--------------------------------------------------------------
function sumNumber(N) {
    let sum = 0
    for (let i = 1; i <= N; i++) {
        sum = sum + i;
    }
    return sum;
}

console.log("The sum of N number is ", sumNumber(10));
//----------------------------------------------------------------
let str = ["hi", "hello", "bye", "!"];
function concat(str) {
    let result = "";
    for (let i = 0; i <= str.length; i++) {
        result = result + str[i];
    }
    return result;
}
console.log(concat(str));
//----------------------------------------------------------------
let greet = "hello";                   //global scope

function changeGreet() {
    let greet = "namaste"                    //function scope
    console.log(greet);
    function innerfunc() {
        console.log(greet);                 //lexical scope
    }
}
console.log(greet);
changeGreet();
//----------------------------------------------------------
let Hello = function () {
    console.log("Hello Sahil Raj")
}

Hello();

//------------------------------------------------------------------

function oddorEvenFactory(request) {
    if (request == "odd") {
        return function (n) {
            console.log(!(n % 2 == 0));
        }

    }
    else if (request = "even") {
        return function (n) {
            console.log((n % 2 == 0));
        }
    }

    else {
        console.log("Wrong request");
    }
}

let request = "odd";
//-------------------------------------------------------------

const calculator =
{
    add(a, b) {
        return a + b;
    }
    ,
    sub(a, b) {
        return a - b;
    },
    mul(a, b) {
        return a * b;
    }
}

console.log("The sum of two number is ", calculator.add(3, 4))
console.log("The subtract of two number is ", calculator.sub(3, 4))
console.log("The multiple of two number is ", calculator.mul(3, 4))
//--------------------------------------------------------------------------------

const calculator1 ={

    add(a, b) {
        return a + b;
    }
    ,
    sub(a, b) {
        return a - b;
    },
    mul(a, b) {
        return a * b;
    }
}

console.log("The sum of two number is ", calculator1.add(13, 4))
console.log("The subtract of two number is ", calculator1.sub(13, 4))
console.log("The multiple of two number is ", calculator1.mul(31, 4))

//-----------------------------------------------------------------------
let printSum=function()
{
  let sum=25+35;
  console.log(sum)
}
printSum();

//---------------------------------------------------------------------------------
greet=()=>{
  console.log("good mornig")
}
greet();
//------------------------------------------------------------------------------------
function printValue(...val)
{
console.log(val);
}

printValue(1,2,3,4,5,6,7,8);

//---------------------------practice topic-------------------------------------
function printNumber(num)
{
    num();
}
printNumber(function()
{
    for(let i=1;i<=10;i++)
    {
        console.log(i);
    }
})
//--------------------------------------------------------------------------------
function discountCalculate(discount)
{
return function(price)
{
    return price-price*(discount/100);
}
}

let discounter=discountCalculate(10)
console.log('the discount of 10 % is',discounter(1200));

//------------------------------------high leve lfunction-------------------------------------------------
function printnumber()
{
    return function(n1,n2)
    {
        return n1+n2;
    
    }
}

let x=printnumber();
console.log('the sum of two number is',x(19,20))

//-------------------------------------------------------------------------------------------------
function printname(name)
{
return function(greet)
{
return (`hello ${name}  and ${greet}`)
}
}

let msg=printname('Sahil')
console.log(msg("good morning"))
//-------------------------------------------------------------------------------------
function counter()
{
    let count=0;
    return function()
    {
        count++;
        return count;
    }
}

let c=counter();
for(let i=0;i<=5;i++)
{
console.log("the value is ",i+1,'number is' ,c())
}

//--------------------------------------------------------------------------------------
(function()
{
    const password="12345";
    console.log(password)
})();
//--------------------------------------------------------------------------------------
(function()
{
let msg="sahil"
console.log(`hello ${msg} and good morning`);
})();