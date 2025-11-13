//-------------------FUNCTION DECLARATION----------------------------------
function greetingMorning() {
    console.log("good morning sahil raj")
}

function greetingEvening() {
    console.log("good evening sahil raj")
}

function greetingNight() {
    greetingMorning()
    greetingEvening();
    console.log("good night sahil raj")
}
greetingNight();
//------------------------------------------------------------------------
function printTable(num) {
    let table = 1;
    console.log("The table of ", num)
    for (let i = 1; i <= 10; i++) {
        console.log(`${num} * ${i} = ${table * i}`)
    }
}

printTable(2);
printTable(3);
//-----------------------FUNCTION EXPRESSION--------------------------------
const name = function printName(fname) {
    console.log(`the first name : ${fname}`);
}
name('sahil');
const lname = function printLName(lname) {
    return lname
}
console.log('the last name ', lname('Raj'));

//-------------------------ARROW FUNCTION------------------------------------
const add = (a, b) => a + b;
console.log(`The Sum of Two Number is ${add(45, 54)}`);

//------------------------------------------------------------------------------
const printNumber=(n) =>
{
    console.log("The number is ",n)
}
printNumber(10);
//--------------------------------------------------------------------------
const printMsg = () => {
    console.log("hello sahil raj  good morning");
}
printMsg();
printMsg();
//------------------------------anonymous function------------------------------
setTimeout(function () {
    console.log("hii sahil");
    console.log('good morning');
    }, 1000);